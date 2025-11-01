package com.moviesummarizer.web.dto;

import java.util.List;

public class UploadDtos {
    public static class TextUploadRequest {
        public String text;
        public String language;
        public String title;
    }
    public static class JobResponse {
        public String jobId;
        public JobResponse(String id){this.jobId=id;}
    }
    public static class SummaryResponse {
        public Long id;
        public String title;
        public String summary;
        public String sentiment;
        public String language;
        public long processingMs;
        public List<String> characters;
    }
}
