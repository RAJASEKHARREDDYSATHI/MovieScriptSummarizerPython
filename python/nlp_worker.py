import sys
import re

# Read all stdin as the script text
text = sys.stdin.read().strip()

if not text:
    print("No content|||Neutral|||")
    sys.exit(0)

# Very naive summary: first 3 sentences
sentences = re.split(r'(?<=[.!?])\s+', text)
summary = ' '.join(sentences[:3]).strip()

# Naive character extraction: frequent capitalized words (length>1)
words = re.findall(r"[A-Z][a-zA-Z]+", text)
from collections import Counter
cnt = Counter([w for w in words if len(w) > 1])
characters = [w for w, c in cnt.most_common(10)]

# Naive sentiment via keyword counts
pos_words = set(["good", "love", "happy", "great", "success", "win", "joy", "hero"])
neg_words = set(["bad", "hate", "sad", "terrible", "fail", "lose", "anger", "villain"])

lw = re.findall(r"[a-zA-Z]+", text.lower())
pos = sum(1 for w in lw if w in pos_words)
neg = sum(1 for w in lw if w in neg_words)
if pos - neg > 1:
    sentiment = "Positive"
elif neg - pos > 1:
    sentiment = "Negative"
else:
    sentiment = "Neutral"

print(f"{summary}|||{sentiment}|||{','.join(characters)}")
