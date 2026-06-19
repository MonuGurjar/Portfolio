import requests
import random
import time

# Corrected endpoint for submission
url = "https://docs.google.com/forms/d/e/1FAIpQLSdLZ-LXg5q8BqW8_adu0dIp451Wgn9-8Bch790lg9-d7KIxmA/formResponse"

# --- DATA POOLS FOR RANDOMIZATION ---
ages = ["20–25 years", "26–35 years", "36–45 years", "Above 45 years"]
sectors = ["IT", "Finance", "Education", "Healthcare", "Business Consultancy"]
arrangements = ["Fully Remote", "Hybrid", "Office-Based"]
likert_scale = ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"]

# Realistic text responses for Q13
text_answers = [
    "Advantage: Flexibility. Challenge: Lack of social interaction.",
    "Advantage: No commute. Challenge: Hard to switch off from work.",
    "Advantage: Better focus. Challenge: Communication delays.",
    "Advantage: More time with family. Challenge: Physical discomfort from home setup.",
    "Advantage: Cost savings. Challenge: Technical issues and internet drops.",
    "Advantage: Autonomy. Challenge: Maintaining a routine."
]

def submit_random_response():
    payload = {
        # Section A: Demographics
        "entry.489891677": random.choice(ages),          # Q1. Age
        "entry.1141080797": random.choice(sectors),      # Q2. Sector
        "entry.952058773": random.choice(arrangements),  # Q3. Work arrangement

        # Section B: Remote Work Experience (Likert Scales)
        "entry.864184219": random.choice(likert_scale),  # Q4. Productivity
        "entry.1015328357": random.choice(likert_scale), # Q5. Flexible hours
        "entry.1519434667": random.choice(likert_scale), # Q6. Work-life balance
        "entry.2120735911": random.choice(likert_scale), # Q7. Boundaries
        "entry.1434851215": random.choice(likert_scale), # Q8. Socially isolated
        "entry.1385864346": random.choice(likert_scale), # Q9. Physical discomfort
        "entry.926402316": random.choice(likert_scale),  # Q10. Tech support
        "entry.397267055": random.choice(likert_scale),  # Q11. Manager support
        "entry.1392845339": random.choice(likert_scale), # Q12. Personal characteristics

        # Open-ended text
        "entry.10500946": random.choice(text_answers),   # Q13. Advantage/Challenge

        # Hidden Google Form Session Parameters
        "fvv": "1",
        "pageHistory": "0",
        "fbzx": "461650961772846284"
    }

    response = requests.post(url, data=payload)
    return response.status_code

# --- EXECUTION LOOP ---
number_of_responses = 100  # Change this to generate more or fewer responses

print(f"Starting generation of {number_of_responses} responses...")

for i in range(number_of_responses):
    status = submit_random_response()

    if status == 200:
        print(f"✅ Response {i+1} submitted successfully.")
    else:
        print(f"❌ Response {i+1} failed with Status Code: {status}")

    # 1.5 second delay to avoid hitting Google's rate limits
    time.sleep(1.5)

print("\nTask complete!")
