import json
import re
import os

categories = [
    'linux', 'tarmoq', 'bash', 'git', 'python', 'docker',
    'cicd', 'terraform', 'ansible', 'monitoring', 'cloud', 'kubernetes'
]

def validate_category(cat):
    file_path = os.path.join('data', f'{cat}.js')
    if not os.path.exists(file_path):
        return False, f"File {file_path} does not exist"
    
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Extract JSON part
    # format: window.DEVOPS_QUESTIONS['cat'] = [ ... ];
    match = re.search(r'\[\s*\{.*\}\s*\]', content, re.DOTALL)
    if not match:
        return False, f"Could not extract array from {file_path}"
    
    array_str = match.group(0)
    try:
        data = json.loads(array_str)
    except Exception as e:
        return False, f"JSON parse error in {file_path}: {e}"
    
    if len(data) != 140:
        return False, f"{file_path} has {len(data)} questions, expected exactly 140"
    
    ids = set()
    questions_set = set()
    ans_counts = {0: 0, 1: 0, 2: 0, 3: 0}
    longest_ans_count = 0

    for idx, q in enumerate(data):
        qid = q.get('id')
        if qid != idx + 1:
            return False, f"Question at index {idx} has invalid id: {qid}"
        if qid in ids:
            return False, f"Duplicate id {qid} in {file_path}"
        ids.add(qid)
        
        q_text = q.get('question', '').strip()
        if len(q_text) < 10:
            return False, f"Question {qid} text is too short: {q_text}"
        if q_text in questions_set:
            return False, f"Duplicate question text: {q_text}"
        questions_set.add(q_text)
        
        opts = q.get('options', [])
        if len(opts) != 4:
            return False, f"Question {qid} has {len(opts)} options, expected 4"
        if len(set(opts)) != 4:
            return False, f"Question {qid} has duplicate options: {opts}"
        
        ans = q.get('answer')
        if ans not in [0, 1, 2, 3]:
            return False, f"Question {qid} has invalid answer index {ans}"
        ans_counts[ans] += 1
        
        # Check if correct answer is always longest
        ans_len = len(opts[ans])
        max_len = max(len(o) for o in opts)
        if ans_len == max_len and max_len > min(len(o) for o in opts):
            longest_ans_count += 1

    longest_pct = (longest_ans_count / 140) * 100
    print(f"[{cat.upper()}] OK! 140 questions. Answer distribution: {ans_counts}. Longest answer %: {longest_pct:.1f}%")
    return True, "OK"

def main():
    all_ok = True
    for cat in categories:
        ok, msg = validate_category(cat)
        if not ok:
            print(f"FAILED: {cat} -> {msg}")
            all_ok = False
    if all_ok:
        print("\nALL 12 CATEGORIES VALIDATED SUCCESSFULLY (1680 questions total)!")
    else:
        print("\nSome categories failed validation.")

if __name__ == '__main__':
    main()
