/* YouTube walkthroughs and mock interviews, checked against YouTube's oEmbed API (Dec 2026).
   kind: "mock" = a real or staged interviewer + candidate session; "walkthrough" = one person solving it interview-style. */
import type { PracticeVideo, Video } from '../types';

export const videos: Record<string, Video[]> = {
  "url-shortener": [["iUU4O1sWtJA", "Beginner System Design Interview: Design Bitly", "Hello Interview", "walkthrough"], ["_TsJizByBvE", "URL Shortener System Design | Pastebin System Design", "Design Gurus (Grokking)", "walkthrough"]],
  "pastebin": [["_TsJizByBvE", "URL Shortener System Design | Pastebin System Design", "Design Gurus (Grokking)", "walkthrough"]],
  "dropbox": [["_UZ1ngy-kOI", "Design Dropbox or Google Drive", "Hello Interview", "walkthrough"]],
  "kv-store": [["6fOoXT1HYxk", "Design a Key-Value Store (with Microsoft Software Engineer)", "Exponent", "mock"], ["Uqk7IQFS-Eo", "Distributed Key-Value Store: System Design Interview", "TechPrep", "walkthrough"]],
  "twitter": [["3yW856jAbZA", "Twitter system design mock interview (with Senior Software Engineer)", "IGotAnOffer: Engineering", "mock"], ["gbysuvl2TZo", "Twitter / Newsfeed: System Design Interview", "TechPrep", "walkthrough"]],
  "instagram": [["QmX2NPkJTKg", "Designing INSTAGRAM: System Design of News Feed", "Gaurav Sen", "walkthrough"]],
  "news-feed": [["Qj4-GruzyDU", "Design FB News Feed w/ ex-Meta Senior Manager", "Hello Interview", "walkthrough"]],
  "youtube": [["IUrQ5_g3XKs", "System Design Interview: Design YouTube", "Hello Interview", "walkthrough"]],
  "chat": [["cr6p0n0N-VA", "Design WhatsApp w/ a Ex-Meta Senior Manager", "Hello Interview", "walkthrough"], ["BBtXb98BzYY", "System Design Interview: Design WhatsApp", "Hayk Simonyan", "walkthrough"]],
  "notifications": [["lQar05ZOq7g", "Notification Service at Scale (1 Billion/Day) | Mock Interview", "Intervue", "mock"], ["pPb6CkSftxE", "System Design Mock Interview: Notification Service", "SDE Skills", "mock"]],
  "google-docs": [["Fp-Wd1BH3hc", "Mock System Design Interview: Design Google Docs / Office 365", "Tech Takshila", "mock"], ["YiZh9Gj75HI", "Google Docs System Design | Operational Transformation", "MsDeep Singh", "walkthrough"]],
  "live-comments": [["LjLx0fCd1k8", "System Design Interview: Design Live Comments", "Hello Interview", "walkthrough"]],
  "typeahead": [["TZ_LSourdUc", "Design Search Autocomplete System", "CodeLucky", "walkthrough"], ["IKRbWT6LqIY", "Design Autocomplete / Typeahead (front-end mock interview)", "Chirag Goel", "mock"]],
  "web-crawler": [["MAuLYRcJEr8", "Design a Web Crawler (full mock interview with Sr. MAANG SWE)", "Exponent", "mock"], ["krsuaUp__pM", "Design a Web Crawler", "Hello Interview", "walkthrough"]],
  "post-search": [["l38XL9914fs", "Design FB Post Search w/ ex-Meta Interviewer", "Hello Interview", "walkthrough"]],
  "top-k": [["y-tA2NW4LNY", "Top-K System Design Interview Breakdown", "Hello Interview", "walkthrough"]],
  "leaderboard": [["D6FKzYYm0eo", "Top-K Leaderboard: System Design Interview", "TechPrep", "walkthrough"], ["6H6Kmt0IRko", "Design a Real-Time Leaderboard", "InterviewDryRun", "walkthrough"]],
  "ad-click-aggregator": [["Zcv_899yqhI", "Design an Ad Click Aggregator", "Hello Interview", "walkthrough"]],
  "yelp": [["pFTyGG4mORk", "Design Yelp, Meta Staff Product Architecture (real mock, anonymized)", "Hello Interview", "mock"]],
  "uber": [["lsKU38RKQSo", "Design Uber w/ a Ex-Meta Staff Engineer", "Hello Interview", "walkthrough"]],
  "ticketmaster": [["fhdPyoO6aXI", "System Design Interview: Design Ticketmaster", "Hello Interview", "walkthrough"]],
  "payments": [["cro7kZk0-EY", "Payment System Design Interview (Stripe)", "The Hot Path", "walkthrough"], ["djc2vfpCvso", "Design Stripe: System Design Interview", "TechPrep", "walkthrough"]],
  "flash-sale": [["U2Acfwcah80", "Flash Sale System: System Design Interview", "TechPrep", "walkthrough"]],
  "auction": [["o8nSXW-B7Rw", "OpenAI & Meta Senior/Staff Mock Interview: Design Online Auction", "Hello Interview", "mock"], ["g8XqFuDkga0", "Online Auction & Bidding Service (with FAANG Senior Engineer)", "System Design Fight Club", "walkthrough"]],
  "rate-limiter": [["SgWb6tWx3S8", "Mock Interview: Design a Rate Limiter (with Meta Engineering Manager)", "Exponent", "mock"], ["MIJFyUPG4Z4", "Design a Distributed Rate Limiter", "Hello Interview", "walkthrough"]],
  "distributed-cache": [["q7i31S4X8RU", "Distributed Cache (Redis): System Design Interview", "TechPrep", "walkthrough"]],
  "message-queue": [["ZwwYgiT9GH0", "Design a Distributed Message Queue: Mock Interview", "Exponent", "mock"], ["1ISRd0bS714", "Message Queues in System Design Interviews", "Hello Interview", "walkthrough"]],
  "job-scheduler": [["hLvB2haod5w", "Design a Distributed Job Scheduler like Airflow", "InterviewWithBunny", "walkthrough"]],
  "metrics": [["SqrwjAmQXG8", "Mock Interview: Design a system that monitors metrics", "SDE Skills", "mock"]],
  "id-generator": [["g3BV_holJK4", "Design a Unique ID Generator (Snowflake)", "LeetJourney", "walkthrough"], ["Ay7A4o4AVr8", "Design a Unique ID Generator (System Design Interview Vol. 1, ch. 7)", "Last Minute Lecture", "walkthrough"]],
  "code-judge": [["1xHADtekTNg", "System Design Interview: Design LeetCode (Online Judge)", "Hello Interview", "walkthrough"]],
};

/* For the "More practice" prompts. */
export const practiceVideos: Record<string, PracticeVideo> = {
  "Tinder": ["18Fg5Akhkqw", "Design Tinder", "Hello Interview"],
  "ChatGPT": ["I9-PUPYZyiw", "Design ChatGPT: Mock Interview (with eBay EM)", "Exponent"],
};

/* Before you start. */
export const generalVideos: Video[] = [
  ["Ru54dxzCyD0", "How to Prepare for System Design Interviews", "Hello Interview", "walkthrough"],
  ["Rd_2oviGqnA", "8 Patterns to Pass Your System Design Interview", "Hello Interview", "walkthrough"],
];
