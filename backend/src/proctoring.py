import sys

def start_proctoring(exam_id):
    print(f"Proctoring started for exam: {exam_id}")
    # Add AI-based proctoring logic here (e.g., face detection, screen monitoring)

if __name__ == "__main__":
    exam_id = sys.argv[1]
    start_proctoring(exam_id)