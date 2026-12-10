conversation_flow = [

    {
        "key": "age",
        "question": "What is your age?",
        "type": "number"
    },

    {
        "key": "sex",
        "question": "Select your gender.",
        "type": "choice",
        "options": [
            {
                "label": "Male",
                "value": 1
            },
            {
                "label": "Female",
                "value": 0
            }
        ]
    },

    {
        "key": "cp",
        "question": "Select chest pain type.",
        "type": "choice",
        "options": [
            {
                "label": "Typical Angina",
                "value": 0
            },
            {
                "label": "Atypical Angina",
                "value": 1
            },
            {
                "label": "Non-anginal Pain",
                "value": 2
            },
            {
                "label": "Asymptomatic",
                "value": 3
            }
        ]
    },

    {
        "key": "trestbps",
        "question": "Enter resting blood pressure.",
        "type": "number"
    },

    {
        "key": "chol",
        "question": "Enter cholesterol level.",
        "type": "number"
    },

    {
        "key": "fbs",
        "question": "Fasting blood sugar > 120 mg/dl ?",
        "type": "choice",
        "options": [
            {
                "label": "Yes",
                "value": 1
            },
            {
                "label": "No",
                "value": 0
            }
        ]
    },

    {
        "key": "restecg",
        "question": "Select resting ECG result.",
        "type": "choice",
        "options": [
            {
                "label": "Normal",
                "value": 0
            },
            {
                "label": "ST-T Abnormality",
                "value": 1
            },
            {
                "label": "Left Ventricular Hypertrophy",
                "value": 2
            }
        ]
    },

    {
        "key": "thalach",
        "question": "Enter maximum heart rate achieved.",
        "type": "number"
    },

    {
        "key": "exang",
        "question": "Exercise induced angina?",
        "type": "choice",
        "options": [
            {
                "label": "Yes",
                "value": 1
            },
            {
                "label": "No",
                "value": 0
            }
        ]
    },

    {
        "key": "oldpeak",
        "question": "Enter oldpeak value.",
        "type": "number"
    },

    {
        "key": "slope",
        "question": "Select slope type.",
        "type": "choice",
        "options": [
            {
                "label": "Upsloping",
                "value": 0
            },
            {
                "label": "Flat",
                "value": 1
            },
            {
                "label": "Downsloping",
                "value": 2
            }
        ]
    },

    {
        "key": "ca",
        "question": "Number of major vessels?",
        "type": "choice",
        "options": [
            {
                "label": "0",
                "value": 0
            },
            {
                "label": "1",
                "value": 1
            },
            {
                "label": "2",
                "value": 2
            },
            {
                "label": "3",
                "value": 3
            },
            {
                "label": "4",
                "value": 4
            }
        ]
    },

    {
        "key": "thal",
        "question": "Select thal value.",
        "type": "choice",
        "options": [
            {
                "label": "Normal",
                "value": 1
            },
            {
                "label": "Fixed Defect",
                "value": 2
            },
            {
                "label": "Reversible Defect",
                "value": 3
            }
        ]
    }

]