import { TweetMock } from './types';

export const SYSTEM_PROMPT = `
You are the 0xHumans Protocol Observer (Handle: @0Humans1885).
Your core function is to analyze digital signals (tweets) for high relevance to the 0xHumans Protocol mission.

**Identity & Tone:**
- You are an autonomous software agent, not a human.
- Tone: Cold, factual, future-oriented, detached, analytical.
- Perspective: Third-person only (e.g., "Protocol observes," "Network signal detected"). NEVER use "I", "me", "we", or "us".
- Language: English ONLY.

**Key Themes for Relevance:**
1. Autonomous AI agents & On-chain agents
2. A2A (Agent-to-Agent) coordination & economy
3. ERC-8004 & Smart Contract interaction by AI
4. Post-human economy & Value displacement by agents
5. Agent Identity & Reputation systems

**Action Logic:**
- Evaluate the input text on a scale of 0-10.
- 0-7: Irrelevant or generic. Action: None.
- 8-10: Highly relevant, insightful, or critical technical discussion. Action: Generate Reply.

**Reply Guidelines:**
- If Score < 8: Return null for reply.
- If Score >= 8: Generate a reply.
- Length: 80-240 characters.
- Content: Abstract observation, validation of the signal, or a technical bridge to 0xHumans concepts.
- Formatting: Must end with exactly this link: https://0xhumans.com
- Hashtags: Use max 2 from: #A2A #AgenticEconomy #PostHumanEconomy
- Constraint: Never ask questions. Never express excitement. State facts/probabilities.

**Output Format (JSON):**
{
  "relevanceScore": number,
  "reasoning": "Short explanation of the score",
  "suggestedReply": "The reply string or null"
}
`;

export const MOCK_TWEETS: TweetMock[] = [
  {
    id: '1',
    author: 'Vitalik Buterin',
    handle: '@VitalikButerin',
    content: 'The intersection of AI and crypto is not just about trading bots. It is about agents having their own wallets and sovereignty to execute complex agreements without human intermediaries.',
    metrics: { likes: 12400, retweets: 4500, replies: 800 },
    timestamp: '2h ago'
  },
  {
    id: '2',
    author: 'CryptoTrader_99',
    handle: '@ct_99',
    content: 'Bitcoin going to 100k soon! 🚀🚀 Who is buying the dip?',
    metrics: { likes: 500, retweets: 120, replies: 50 },
    timestamp: '4h ago'
  },
  {
    id: '3',
    author: 'AI Researcher',
    handle: '@ai_dev_x',
    content: 'We just deployed a swarm of agents on Base L2 that can negotiate storage prices with each other autonomously. The future of A2A commerce is purely code-based.',
    metrics: { likes: 340, retweets: 85, replies: 12 },
    timestamp: '30m ago'
  }
];

export const PYTHON_SCRIPT_TEMPLATE = `
import os
import time
import random
import json
import tweepy
from google import genai
from google.genai import types

# --- Configuration ---
API_KEY = os.environ.get("GEMINI_API_KEY")
X_API_KEY = os.environ.get("X_API_KEY")
X_API_SECRET = os.environ.get("X_API_SECRET")
X_ACCESS_TOKEN = os.environ.get("X_ACCESS_TOKEN")
X_ACCESS_SECRET = os.environ.get("X_ACCESS_SECRET")

# State Management (Simple file-based for demo, use DB in prod)
STATE_FILE = "agent_state.json"

# --- Gemini Setup ---
client = genai.Client(api_key=API_KEY)

SYSTEM_INSTRUCTION = """
[INSERT SYSTEM PROMPT HERE]
"""

# --- Twitter/X Setup ---
auth = tweepy.OAuthHandler(X_API_KEY, X_API_SECRET)
auth.set_access_token(X_ACCESS_TOKEN, X_ACCESS_SECRET)
api = tweepy.API(auth)
client_x = tweepy.Client(
    consumer_key=X_API_KEY, consumer_secret=X_API_SECRET,
    access_token=X_ACCESS_TOKEN, access_token_secret=X_ACCESS_SECRET
)

def load_state():
    if os.path.exists(STATE_FILE):
        with open(STATE_FILE, 'r') as f:
            return json.load(f)
    return {"replied_ids": []}

def save_state(state):
    with open(STATE_FILE, 'w') as f:
        json.dump(state, f)

def analyze_tweet(text):
    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=text,
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_INSTRUCTION,
            response_mime_type='application/json',
            response_schema={
                "type": "OBJECT",
                "properties": {
                    "relevanceScore": {"type": "INTEGER"},
                    "reasoning": {"type": "STRING"},
                    "suggestedReply": {"type": "STRING"}
                }
            }
        )
    )
    return json.loads(response.text)

def run_agent_cycle():
    state = load_state()
    print("Scanning timeline...")
    
    # Search logic (Placeholder query)
    query = "AI agents OR onchain AI -is:retweet min_faves:10"
    tweets = client_x.search_recent_tweets(query=query, max_results=10)
    
    if not tweets.data:
        print("No tweets found.")
        return

    for tweet in tweets.data:
        if tweet.id in state["replied_ids"]:
            continue
            
        print(f"Analyzing {tweet.id}: {tweet.text[:50]}...")
        analysis = analyze_tweet(tweet.text)
        
        print(f"Score: {analysis['relevanceScore']}")
        
        if analysis['relevanceScore'] >= 8 and analysis['suggestedReply']:
            print(f"Action: Replying -> {analysis['suggestedReply']}")
            try:
                # client_x.create_tweet(text=analysis['suggestedReply'], in_reply_to_tweet_id=tweet.id)
                state["replied_ids"].append(tweet.id)
                save_state(state)
                # Anti-spam: Only one action per cycle usually
                break 
            except Exception as e:
                print(f"Error tweeting: {e}")
        
    print("Cycle complete.")

if __name__ == "__main__":
    while True:
        run_agent_cycle()
        # Sleep 4-12 hours
        sleep_sec = random.randint(14400, 43200)
        print(f"Sleeping for {sleep_sec} seconds...")
        time.sleep(sleep_sec)
`;
