package com.moviesummarizer.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.*;

@Service
public class NlpService {
    @Value("${app.python.path:python}")
    private String pythonPath;

    @Value("${app.python.script:../python/nlp_worker.py}")
    private String scriptPath;

    public Map<String, Object> summarize(String text, String language) throws IOException, InterruptedException {
        ProcessBuilder pb = new ProcessBuilder(pythonPath, scriptPath);
        pb.redirectErrorStream(true);
        Process p = pb.start();
        try(OutputStream os = p.getOutputStream(); OutputStreamWriter w = new OutputStreamWriter(os, StandardCharsets.UTF_8)){
            w.write(text);
        }
        StringBuilder sb = new StringBuilder();
        try(InputStream is = p.getInputStream(); InputStreamReader r = new InputStreamReader(is, StandardCharsets.UTF_8); BufferedReader br = new BufferedReader(r)){
            String line;
            while((line = br.readLine()) != null){ sb.append(line); }
        }
        int code = p.waitFor();
        if(code != 0){ throw new RuntimeException("NLP worker failed"); }
        Map<String,Object> result = new HashMap<>();
        // very naive protocol: summary ||| sentiment ||| char1,char2
        String[] parts = sb.toString().split("\\|\\|\\|", -1);
        result.put("summary", parts.length>0?parts[0]:"");
        result.put("sentiment", parts.length>1?parts[1]:"Neutral");
        List<String> chars = new ArrayList<>();
        if(parts.length>2 && !parts[2].isEmpty()){
            for(String c: parts[2].split(",")) chars.add(c.trim());
        }
        result.put("characters", chars);
        return result;
    }
}
