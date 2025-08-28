-- Seeding assessment types for psychological tests

INSERT INTO assessment_types (id, name, category, description, questions, scoring_method) VALUES 
(
    gen_random_uuid(),
    'PHQ-9 우울 검사',
    'depression',
    '지난 2주간의 우울 증상을 평가하는 검사입니다.',
    '[
        {"id": 1, "text": "일 또는 여가활동을 하는데 흥미나 즐거움을 느끼지 못함", "type": "likert", "scale": 4},
        {"id": 2, "text": "기분이 가라앉거나, 우울하거나, 절망적임", "type": "likert", "scale": 4},
        {"id": 3, "text": "잠들기 어렵거나 자주 깨거나 너무 많이 잠", "type": "likert", "scale": 4},
        {"id": 4, "text": "피곤하다고 느끼거나 기력이 없음", "type": "likert", "scale": 4},
        {"id": 5, "text": "식욕이 떨어지거나 과식을 함", "type": "likert", "scale": 4},
        {"id": 6, "text": "자신을 부정적으로 봄", "type": "likert", "scale": 4},
        {"id": 7, "text": "집중하기 어려움", "type": "likert", "scale": 4},
        {"id": 8, "text": "다른 사람들이 눈치챌 정도로 말과 행동이 느려짐", "type": "likert", "scale": 4},
        {"id": 9, "text": "자해하거나 죽는 것이 낫겠다는 생각", "type": "likert", "scale": 4}
    ]',
    '{"method": "sum", "ranges": [{"min": 0, "max": 4, "level": "minimal"}, {"min": 5, "max": 9, "level": "mild"}, {"min": 10, "max": 14, "level": "moderate"}, {"min": 15, "max": 19, "level": "moderately_severe"}, {"min": 20, "max": 27, "level": "severe"}]}'
),
(
    gen_random_uuid(),
    'Beck 우울 검사 (BDI-II)',
    'depression',
    'Beck 우울 척도로 우울 증상의 심각도를 측정합니다.',
    '[
        {"id": 1, "text": "슬픔", "type": "multiple_choice", "options": ["슬프지 않다", "슬프다", "항상 슬프고 기운을 낼 수 없다", "너무 슬프고 불행해서 견딜 수 없다"]},
        {"id": 2, "text": "비관주의", "type": "multiple_choice", "options": ["미래에 대해 낙담하지 않는다", "미래에 대해 평소보다 낙담한다", "앞으로 기대할 것이 없다고 느낀다", "미래는 절망적이며 나아질 가능성이 없다고 느낀다"]},
        {"id": 3, "text": "과거의 실패", "type": "multiple_choice", "options": ["실패자라고 느끼지 않는다", "평균보다 많이 실패했다고 느낀다", "과거를 돌이켜보면 실패투성이다", "완전한 실패자라고 느낀다"]}
    ]',
    '{"method": "sum", "ranges": [{"min": 0, "max": 13, "level": "minimal"}, {"min": 14, "max": 19, "level": "mild"}, {"min": 20, "max": 28, "level": "moderate"}, {"min": 29, "max": 63, "level": "severe"}]}'
),
(
    gen_random_uuid(),
    'GAD-7 불안 검사',
    'anxiety',
    '일반화된 불안장애 선별을 위한 검사입니다.',
    '[
        {"id": 1, "text": "초조하거나 불안하거나 조마조마함을 느낌", "type": "likert", "scale": 4},
        {"id": 2, "text": "걱정하는 것을 멈추거나 조절할 수 없음", "type": "likert", "scale": 4},
        {"id": 3, "text": "여러 가지 것들에 대해 너무 많이 걱정함", "type": "likert", "scale": 4},
        {"id": 4, "text": "편안하게 있기가 어려움", "type": "likert", "scale": 4},
        {"id": 5, "text": "너무 안절부절못해서 가만히 있기 힘듦", "type": "likert", "scale": 4},
        {"id": 6, "text": "쉽게 짜증이 나거나 성을 잘 냄", "type": "likert", "scale": 4},
        {"id": 7, "text": "마치 끔찍한 일이 일어날 것처럼 두려움을 느낌", "type": "likert", "scale": 4}
    ]',
    '{"method": "sum", "ranges": [{"min": 0, "max": 4, "level": "minimal"}, {"min": 5, "max": 9, "level": "mild"}, {"min": 10, "max": 14, "level": "moderate"}, {"min": 15, "max": 21, "level": "severe"}]}'
),
(
    gen_random_uuid(),
    '상담 만족도 검사',
    'satisfaction',
    '상담 서비스에 대한 만족도를 평가합니다.',
    '[
        {"id": 1, "text": "상담사와의 관계에 만족하십니까?", "type": "likert", "scale": 5},
        {"id": 2, "text": "상담 내용이 도움이 되었습니까?", "type": "likert", "scale": 5},
        {"id": 3, "text": "상담 환경이 편안했습니까?", "type": "likert", "scale": 5},
        {"id": 4, "text": "다른 사람에게 이 상담을 추천하시겠습니까?", "type": "likert", "scale": 5},
        {"id": 5, "text": "전반적으로 상담에 만족하십니까?", "type": "likert", "scale": 5}
    ]',
    '{"method": "average", "ranges": [{"min": 1, "max": 2, "level": "low"}, {"min": 2.1, "max": 3.5, "level": "moderate"}, {"min": 3.6, "max": 5, "level": "high"}]}'
),
(
    gen_random_uuid(),
    'ORS (Outcome Rating Scale)',
    'ors',
    '치료 결과를 측정하는 간단한 척도입니다.',
    '[
        {"id": 1, "text": "개인적 안녕감 (개인적으로 어떻게 지내고 계십니까?)", "type": "visual_analog", "min_label": "전혀 좋지 않음", "max_label": "매우 좋음"},
        {"id": 2, "text": "대인관계 (가족, 친구들과의 관계는 어떻습니까?)", "type": "visual_analog", "min_label": "전혀 좋지 않음", "max_label": "매우 좋음"},
        {"id": 3, "text": "사회적 역할 (직장, 학교, 기타 중요한 활동은 어떻습니까?)", "type": "visual_analog", "min_label": "전혀 좋지 않음", "max_label": "매우 좋음"},
        {"id": 4, "text": "전반적 안녕감 (전반적으로 어떻게 지내고 계십니까?)", "type": "visual_analog", "min_label": "전혀 좋지 않음", "max_label": "매우 좋음"}
    ]',
    '{"method": "sum", "max_score": 40, "ranges": [{"min": 0, "max": 24.9, "level": "clinical"}, {"min": 25, "max": 40, "level": "non_clinical"}]}'
);
