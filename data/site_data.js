window.SITE_DATA = {
  "config": {
    "modelName": "LAM-MathDiag",
    "newBenchName": "MathTrace",
    "paperTitle": "LAM-MathDiag: A Large Multimodal Model for Evidence-Grounded Error Diagnosis in Math Education",
    "subtitle": "Evidence-Grounded Error Localization, Root-Cause Diagnosis, and Revision-Oriented Tutoring via PRECDU",
    "totalProblems": 8718,
    "multimodalProblems": 7656,
    "textOnlyProblems": 1062,
    "numModels": 18,
    "numBenchmarks": 6,
    "links": {
      "paper": "#citation",
      "demo": "https://huggingface.co/spaces/easylearning/LAM-MathDiag-Demo",
      "huggingface": "https://huggingface.co/easylearning/LAM-MathDiag",
      "evalSuite": "#performance"
    }
  },
  "datasets": [
    {
      "name": "ErrorRadar",
      "total": 2376,
      "multimodal": 2376,
      "textOnly": 0,
      "focus": "K–12 problem diagrams & structured error steps"
    },
    {
      "name": "DrawEduMath",
      "total": 2030,
      "multimodal": 2030,
      "textOnly": 0,
      "focus": "Authentic messy handwritten K–12 student work"
    },
    {
      "name": "ScratchMath",
      "total": 1720,
      "multimodal": 1720,
      "textOnly": 0,
      "focus": "Primary & middle-school handwritten scratchpads"
    },
    {
      "name": "NewBench",
      "total": 1419,
      "multimodal": 1419,
      "textOnly": 0,
      "focus": "Curated K–12 multimodal drafts across 37 error types"
    },
    {
      "name": "StepVerify",
      "total": 1002,
      "multimodal": 0,
      "textOnly": 1002,
      "focus": "Text-based multi-step solution verification"
    },
    {
      "name": "TutorBench",
      "total": 171,
      "multimodal": 111,
      "textOnly": 60,
      "focus": "College calculus & statistics tutoring"
    }
  ],
  "leaderboard": [
    {
      "model": "Claude-Fable-5.1",
      "isOurs": false,
      "tier": "proprietary",
      "vendor": "claude",
      "glm": {
        "Overall": 77.6,
        "ErrorRadar": 82.8,
        "DrawEduMath": 59.9,
        "ScratchMath": 79.8,
        "StepVerify": 86.9,
        "TutorBench": 81.9,
        "NewBench": 84.8
      },
      "deepseek": {
        "Overall": 69.4,
        "ErrorRadar": 75.5,
        "DrawEduMath": 49.9,
        "ScratchMath": 70.3,
        "StepVerify": 81.1,
        "TutorBench": 74.5,
        "NewBench": 77.1
      },
      "average": {
        "Overall": 73.5,
        "ErrorRadar": 79.2,
        "DrawEduMath": 54.9,
        "ScratchMath": 75.0,
        "StepVerify": 84.0,
        "TutorBench": 78.2,
        "NewBench": 80.9
      }
    },
    {
      "model": "Squirrel AI",
      "isOurs": true,
      "tier": "ours",
      "vendor": "squirrel",
      "glm": {
        "Overall": 77.9,
        "ErrorRadar": 83.4,
        "DrawEduMath": 68.8,
        "ScratchMath": 74.5,
        "StepVerify": 79.1,
        "TutorBench": 79.4,
        "NewBench": 85.0
      },
      "deepseek": {
        "Overall": 67.7,
        "ErrorRadar": 73.5,
        "DrawEduMath": 57.3,
        "ScratchMath": 64.6,
        "StepVerify": 67.1,
        "TutorBench": 68.9,
        "NewBench": 77.2
      },
      "average": {
        "Overall": 72.8,
        "ErrorRadar": 78.5,
        "DrawEduMath": 63.0,
        "ScratchMath": 69.5,
        "StepVerify": 73.1,
        "TutorBench": 74.2,
        "NewBench": 81.1
      }
    },
    {
      "model": "GPT-6-Astra",
      "isOurs": false,
      "tier": "proprietary",
      "vendor": "gpt",
      "glm": {
        "Overall": 76.3,
        "ErrorRadar": 81.7,
        "DrawEduMath": 58.3,
        "ScratchMath": 79.7,
        "StepVerify": 82.4,
        "TutorBench": 77.7,
        "NewBench": 84.5
      },
      "deepseek": {
        "Overall": 67.5,
        "ErrorRadar": 73.4,
        "DrawEduMath": 48.6,
        "ScratchMath": 69.6,
        "StepVerify": 75.0,
        "TutorBench": 69.4,
        "NewBench": 76.3
      },
      "average": {
        "Overall": 71.9,
        "ErrorRadar": 77.6,
        "DrawEduMath": 53.5,
        "ScratchMath": 74.7,
        "StepVerify": 78.7,
        "TutorBench": 73.6,
        "NewBench": 80.4
      }
    },
    {
      "model": "Gemini-4-Argon",
      "isOurs": false,
      "tier": "proprietary",
      "vendor": "gemini",
      "glm": {
        "Overall": 74.5,
        "ErrorRadar": 80.8,
        "DrawEduMath": 57.6,
        "ScratchMath": 75.8,
        "StepVerify": 80.5,
        "TutorBench": 77.7,
        "NewBench": 81.6
      },
      "deepseek": {
        "Overall": 66.4,
        "ErrorRadar": 73.8,
        "DrawEduMath": 47.2,
        "ScratchMath": 66.8,
        "StepVerify": 74.9,
        "TutorBench": 69.8,
        "NewBench": 74.4
      },
      "average": {
        "Overall": 70.5,
        "ErrorRadar": 77.3,
        "DrawEduMath": 52.4,
        "ScratchMath": 71.3,
        "StepVerify": 77.7,
        "TutorBench": 73.8,
        "NewBench": 78.0
      }
    },
    {
      "model": "Kimi-K3",
      "isOurs": false,
      "tier": "proprietary",
      "vendor": "kimi",
      "glm": {
        "Overall": 70.0,
        "ErrorRadar": 75.1,
        "DrawEduMath": 51.8,
        "ScratchMath": 71.6,
        "StepVerify": 78.7,
        "TutorBench": 75.5,
        "NewBench": 79.2
      },
      "deepseek": {
        "Overall": 62.6,
        "ErrorRadar": 67.9,
        "DrawEduMath": 43.2,
        "ScratchMath": 63.9,
        "StepVerify": 71.6,
        "TutorBench": 68.1,
        "NewBench": 72.9
      },
      "average": {
        "Overall": 66.3,
        "ErrorRadar": 71.5,
        "DrawEduMath": 47.5,
        "ScratchMath": 67.8,
        "StepVerify": 75.2,
        "TutorBench": 71.8,
        "NewBench": 76.1
      }
    },
    {
      "model": "GLM-5.3-Flash",
      "isOurs": false,
      "tier": "proprietary",
      "vendor": "glm",
      "glm": {
        "Overall": 68.4,
        "ErrorRadar": 74.0,
        "DrawEduMath": 53.5,
        "ScratchMath": 68.5,
        "StepVerify": 73.7,
        "TutorBench": 73.0,
        "NewBench": 74.5
      },
      "deepseek": {
        "Overall": 61.1,
        "ErrorRadar": 66.7,
        "DrawEduMath": 45.1,
        "ScratchMath": 62.2,
        "StepVerify": 66.9,
        "TutorBench": 65.9,
        "NewBench": 68.7
      },
      "average": {
        "Overall": 64.8,
        "ErrorRadar": 70.3,
        "DrawEduMath": 49.3,
        "ScratchMath": 65.3,
        "StepVerify": 70.3,
        "TutorBench": 69.5,
        "NewBench": 71.6
      }
    },
    {
      "model": "Grok-4.7",
      "isOurs": false,
      "tier": "proprietary",
      "vendor": "grok",
      "glm": {
        "Overall": 65.8,
        "ErrorRadar": 70.6,
        "DrawEduMath": 46.0,
        "ScratchMath": 69.6,
        "StepVerify": 76.5,
        "TutorBench": 73.2,
        "NewBench": 73.2
      },
      "deepseek": {
        "Overall": 58.8,
        "ErrorRadar": 64.1,
        "DrawEduMath": 38.3,
        "ScratchMath": 61.9,
        "StepVerify": 69.5,
        "TutorBench": 66.4,
        "NewBench": 67.4
      },
      "average": {
        "Overall": 62.3,
        "ErrorRadar": 67.3,
        "DrawEduMath": 42.1,
        "ScratchMath": 65.8,
        "StepVerify": 73.0,
        "TutorBench": 69.8,
        "NewBench": 70.3
      }
    },
    {
      "model": "DeepSeek-V4.1-Flash",
      "isOurs": false,
      "tier": "proprietary",
      "vendor": "deepseek",
      "glm": {
        "Overall": 60.0,
        "ErrorRadar": 64.8,
        "DrawEduMath": 46.1,
        "ScratchMath": 58.6,
        "StepVerify": 68.6,
        "TutorBench": 62.6,
        "NewBench": 66.2
      },
      "deepseek": {
        "Overall": 54.0,
        "ErrorRadar": 58.3,
        "DrawEduMath": 39.2,
        "ScratchMath": 53.7,
        "StepVerify": 62.1,
        "TutorBench": 56.3,
        "NewBench": 61.6
      },
      "average": {
        "Overall": 57.0,
        "ErrorRadar": 61.5,
        "DrawEduMath": 42.7,
        "ScratchMath": 56.2,
        "StepVerify": 65.3,
        "TutorBench": 59.5,
        "NewBench": 63.9
      }
    },
    {
      "model": "Omni-Edu-27B",
      "isOurs": false,
      "tier": "open",
      "vendor": "omni",
      "glm": {
        "Overall": 54.2,
        "ErrorRadar": 61.9,
        "DrawEduMath": 37.8,
        "ScratchMath": 56.0,
        "StepVerify": 59.4,
        "TutorBench": 50.7,
        "NewBench": 59.3
      },
      "deepseek": {
        "Overall": 47.3,
        "ErrorRadar": 54.1,
        "DrawEduMath": 31.0,
        "ScratchMath": 48.9,
        "StepVerify": 51.0,
        "TutorBench": 42.2,
        "NewBench": 55.3
      },
      "average": {
        "Overall": 50.8,
        "ErrorRadar": 58.0,
        "DrawEduMath": 34.4,
        "ScratchMath": 52.5,
        "StepVerify": 55.2,
        "TutorBench": 46.5,
        "NewBench": 57.3
      }
    },
    {
      "model": "Qwen3.8-27B",
      "isOurs": false,
      "tier": "open",
      "vendor": "qwen",
      "glm": {
        "Overall": 53.7,
        "ErrorRadar": 62.2,
        "DrawEduMath": 32.0,
        "ScratchMath": 57.5,
        "StepVerify": 61.5,
        "TutorBench": 54.9,
        "NewBench": 60.2
      },
      "deepseek": {
        "Overall": 47.0,
        "ErrorRadar": 54.3,
        "DrawEduMath": 26.2,
        "ScratchMath": 50.3,
        "StepVerify": 53.9,
        "TutorBench": 46.2,
        "NewBench": 55.8
      },
      "average": {
        "Overall": 50.4,
        "ErrorRadar": 58.2,
        "DrawEduMath": 29.1,
        "ScratchMath": 53.9,
        "StepVerify": 57.7,
        "TutorBench": 50.5,
        "NewBench": 58.0
      }
    },
    {
      "model": "Qwen3.5-9B",
      "isOurs": false,
      "tier": "open",
      "vendor": "qwen",
      "glm": {
        "Overall": 52.7,
        "ErrorRadar": 59.5,
        "DrawEduMath": 38.2,
        "ScratchMath": 52.4,
        "StepVerify": 61.8,
        "TutorBench": 58.7,
        "NewBench": 55.2
      },
      "deepseek": {
        "Overall": 45.3,
        "ErrorRadar": 50.7,
        "DrawEduMath": 31.4,
        "ScratchMath": 45.4,
        "StepVerify": 52.8,
        "TutorBench": 47.1,
        "NewBench": 50.7
      },
      "average": {
        "Overall": 49.0,
        "ErrorRadar": 55.1,
        "DrawEduMath": 34.8,
        "ScratchMath": 48.9,
        "StepVerify": 57.3,
        "TutorBench": 52.9,
        "NewBench": 53.0
      }
    },
    {
      "model": "GLM-4.1V-9B-Thinking",
      "isOurs": false,
      "tier": "open",
      "vendor": "glm",
      "glm": {
        "Overall": 50.8,
        "ErrorRadar": 55.2,
        "DrawEduMath": 28.5,
        "ScratchMath": 56.3,
        "StepVerify": 66.8,
        "TutorBench": 42.4,
        "NewBench": 58.6
      },
      "deepseek": {
        "Overall": 46.0,
        "ErrorRadar": 50.0,
        "DrawEduMath": 25.5,
        "ScratchMath": 51.7,
        "StepVerify": 59.5,
        "TutorBench": 38.5,
        "NewBench": 53.6
      },
      "average": {
        "Overall": 48.4,
        "ErrorRadar": 52.6,
        "DrawEduMath": 27.0,
        "ScratchMath": 54.0,
        "StepVerify": 63.1,
        "TutorBench": 40.5,
        "NewBench": 56.1
      }
    },
    {
      "model": "Qwen3.5-9B-Base",
      "isOurs": false,
      "tier": "open",
      "vendor": "qwen",
      "glm": {
        "Overall": 50.3,
        "ErrorRadar": 56.3,
        "DrawEduMath": 39.4,
        "ScratchMath": 49.9,
        "StepVerify": 55.4,
        "TutorBench": 53.0,
        "NewBench": 52.3
      },
      "deepseek": {
        "Overall": 44.3,
        "ErrorRadar": 49.0,
        "DrawEduMath": 33.3,
        "ScratchMath": 44.3,
        "StepVerify": 48.0,
        "TutorBench": 46.6,
        "NewBench": 49.3
      },
      "average": {
        "Overall": 47.3,
        "ErrorRadar": 52.6,
        "DrawEduMath": 36.3,
        "ScratchMath": 47.1,
        "StepVerify": 51.7,
        "TutorBench": 49.8,
        "NewBench": 50.8
      }
    },
    {
      "model": "Omni-Edu-9B",
      "isOurs": false,
      "tier": "open",
      "vendor": "omni",
      "glm": {
        "Overall": 49.1,
        "ErrorRadar": 55.9,
        "DrawEduMath": 42.0,
        "ScratchMath": 49.7,
        "StepVerify": 47.3,
        "TutorBench": 43.6,
        "NewBench": 49.3
      },
      "deepseek": {
        "Overall": 41.7,
        "ErrorRadar": 47.1,
        "DrawEduMath": 33.6,
        "ScratchMath": 42.6,
        "StepVerify": 39.7,
        "TutorBench": 36.2,
        "NewBench": 45.3
      },
      "average": {
        "Overall": 45.4,
        "ErrorRadar": 51.5,
        "DrawEduMath": 37.8,
        "ScratchMath": 46.2,
        "StepVerify": 43.5,
        "TutorBench": 39.9,
        "NewBench": 47.3
      }
    },
    {
      "model": "InternVL3_5-8B",
      "isOurs": false,
      "tier": "open",
      "vendor": "open",
      "glm": {
        "Overall": 41.7,
        "ErrorRadar": 43.4,
        "DrawEduMath": 35.5,
        "ScratchMath": 44.1,
        "StepVerify": 41.6,
        "TutorBench": 41.5,
        "NewBench": 44.9
      },
      "deepseek": {
        "Overall": 37.9,
        "ErrorRadar": 37.7,
        "DrawEduMath": 30.0,
        "ScratchMath": 41.5,
        "StepVerify": 39.9,
        "TutorBench": 36.7,
        "NewBench": 43.6
      },
      "average": {
        "Overall": 39.8,
        "ErrorRadar": 40.5,
        "DrawEduMath": 32.8,
        "ScratchMath": 42.8,
        "StepVerify": 40.8,
        "TutorBench": 39.1,
        "NewBench": 44.2
      }
    },
    {
      "model": "Ministral-3-14B-Reasoning-2512",
      "isOurs": false,
      "tier": "open",
      "vendor": "open",
      "glm": {
        "Overall": 41.8,
        "ErrorRadar": 41.6,
        "DrawEduMath": 29.1,
        "ScratchMath": 44.8,
        "StepVerify": 56.2,
        "TutorBench": 40.5,
        "NewBench": 47.6
      },
      "deepseek": {
        "Overall": 35.9,
        "ErrorRadar": 34.6,
        "DrawEduMath": 24.3,
        "ScratchMath": 40.4,
        "StepVerify": 47.0,
        "TutorBench": 33.1,
        "NewBench": 43.0
      },
      "average": {
        "Overall": 38.8,
        "ErrorRadar": 38.1,
        "DrawEduMath": 26.7,
        "ScratchMath": 42.6,
        "StepVerify": 51.6,
        "TutorBench": 36.8,
        "NewBench": 45.3
      }
    },
    {
      "model": "MiniCPM-V-4_5",
      "isOurs": false,
      "tier": "open",
      "vendor": "open",
      "glm": {
        "Overall": 38.5,
        "ErrorRadar": 37.0,
        "DrawEduMath": 36.9,
        "ScratchMath": 40.2,
        "StepVerify": 40.0,
        "TutorBench": 34.4,
        "NewBench": 41.0
      },
      "deepseek": {
        "Overall": 35.0,
        "ErrorRadar": 32.7,
        "DrawEduMath": 32.1,
        "ScratchMath": 37.6,
        "StepVerify": 36.3,
        "TutorBench": 31.0,
        "NewBench": 39.1
      },
      "average": {
        "Overall": 36.8,
        "ErrorRadar": 34.9,
        "DrawEduMath": 34.5,
        "ScratchMath": 38.9,
        "StepVerify": 38.1,
        "TutorBench": 32.7,
        "NewBench": 40.0
      }
    },
    {
      "model": "Llama-3.2-11B-Vision-Instruct",
      "isOurs": false,
      "tier": "open",
      "vendor": "open",
      "glm": {
        "Overall": 24.0,
        "ErrorRadar": 26.6,
        "DrawEduMath": 18.0,
        "ScratchMath": 25.3,
        "StepVerify": 25.4,
        "TutorBench": 21.0,
        "NewBench": 24.1
      },
      "deepseek": {
        "Overall": 23.3,
        "ErrorRadar": 25.6,
        "DrawEduMath": 18.1,
        "ScratchMath": 25.2,
        "StepVerify": 24.0,
        "TutorBench": 20.6,
        "NewBench": 24.1
      },
      "average": {
        "Overall": 23.6,
        "ErrorRadar": 26.1,
        "DrawEduMath": 18.1,
        "ScratchMath": 25.2,
        "StepVerify": 24.7,
        "TutorBench": 20.8,
        "NewBench": 24.1
      }
    }
  ],
  "rubric": [
    {
      "id": "U",
      "name": "Understanding",
      "weight": 10,
      "color": "#BCD4D0",
      "textColor": "#4E7A74",
      "desc": "Accurately read problem conditions, reconstruct the student's visible reasoning path, and ground every diagnostic claim in observable evidence.",
      "criteria": [
        {
          "id": "U1",
          "name": "Information Accuracy",
          "levels": [
            "Fails to identify core task information, or misreads/fabricates decisive values with no usable core recognition.",
            "Misreads or fabricates decisive details while correctly reading other relevant core information.",
            "Local misreading or omission affecting part of the analysis.",
            "All decisive problem and student details are accurate, with only a minor secondary omission that leaves the main conclusion unchanged.",
            "All decisive numbers, symbols, visual relationships, and relevant secondary constraints match source materials completely."
          ],
          "g1": "Every decisive number, symbol, visual relationship, task requirement, and student record matches source materials.",
          "g2": "Secondary details involved in the analysis are accurately mapped without omitting constraints that alter the explanation."
        },
        {
          "id": "U2",
          "name": "Student Reasoning",
          "levels": [
            "Does not reconstruct visible student reasoning, or relies entirely on fabricated steps.",
            "Retains some real student steps, yet fabricates or misreconstructs decisive steps.",
            "Repeats isolated steps or the final answer without linking how steps connect.",
            "Connects the student's main visible reasoning path and identifies the deviation point without tracing how it propagates.",
            "Separates valid original steps from the first deviation and traces along shown work how that error drives downstream results."
          ],
          "g1": "Clearly identifies still-valid relationships in the student's original path and pinpoints the first point of deviation.",
          "g2": "Traces along the student's shown work how that deviation produces subsequent outcomes and downstream consequences."
        },
        {
          "id": "U3",
          "name": "Diagnostic Basis",
          "levels": [
            "No diagnostic evidence, or core diagnosis contradicts source materials.",
            "Links one judgment to evidence while asserting another unsupported core attribution as fact.",
            "Frames key attribution strictly as a hedged hypothesis without distinguishing evidence.",
            "Main judgments rest on visible evidence with unobserved steps hedged, without clarifying the exact scope of support.",
            "Explicitly connects every core judgment to concrete student/problem facts and cleanly bounds what remains unobserved."
          ],
          "g1": "Links each core diagnostic judgment directly to specific student records or problem facts and explains what the evidence supports.",
          "g2": "Never states unprovable mechanisms as fact; explicitly notes genuine ambiguity and specifies how to verify it."
        }
      ]
    },
    {
      "id": "D",
      "name": "Diagnosis",
      "weight": 20,
      "color": "#6D9CA2",
      "textColor": "#3B6A70",
      "desc": "Pinpoint where the solution breaks down, unpack the exact mechanism behind the mistake, and prioritize root causes over downstream symptoms.",
      "criteria": [
        {
          "id": "D1",
          "name": "Error Localization",
          "levels": [
            "Fails to identify a real error, or flags correct student work as wrong.",
            "Locates a real error while also falsely reporting another nonexistent core error.",
            "Points only to an incorrect final answer or broad region without pinpointing an observable deviation.",
            "Accurately locates the erroneous step, value, or interpretation without false positives.",
            "Pinpoints the earliest verifiable error, marks its boundary with prior valid work, and separates root operation from symptom."
          ],
          "g1": "Pinpoints the earliest verifiable error and clearly marks its boundary against prior valid student steps.",
          "g2": "Distinguishes the erroneous operation itself from the wrong numerical result or downstream symptoms it triggers."
        },
        {
          "id": "D2",
          "name": "Error Mechanism",
          "levels": [
            "States neither error category nor mechanism, or relies on invalid/unsupported assertions.",
            "Contains a valid fragment while the core mechanism remains erroneous or unsupported.",
            "Labels an error category or surface symptom, or hedges all unconfirmed mechanisms cleanly.",
            "Identifies the specific confusion grounded in student work and contrasts original vs. required procedures.",
            "Explains what quantity or relationship the wrong operation actually computed and which governing condition it violated."
          ],
          "g1": "Explains which quantities or conditions the student's operation actually combined and what relationship that combination represents.",
          "g2": "Names the governing condition and explains how the original operation violates it (e.g., role confusion, scope mismatch, double counting)."
        },
        {
          "id": "D3",
          "name": "Coverage & Priority",
          "levels": [
            "Misses real necessary errors; targets only nonexistent or irrelevant issues.",
            "Notices an anomaly yet still directs fixes toward nonexistent or irrelevant issues.",
            "Misses a necessary root cause or independent error, or substitutes a worked solution for diagnosis.",
            "Covers all confirmed necessary errors and separates independent mistakes from downstream consequences.",
            "Orders fixes by dependency rationale and explains which downstream errors resolve automatically vs. need separate repair."
          ],
          "g1": "Specifies the repair order across errors with dependency rationale (or explicitly notes independence).",
          "g2": "Explains which downstream symptoms disappear once the root cause is fixed and why retained work needs no change."
        }
      ]
    },
    {
      "id": "C",
      "name": "Correctness",
      "weight": 20,
      "color": "#C1D4E1",
      "textColor": "#507088",
      "desc": "Ensure the diagnostic explanation itself is mathematically sound in concepts, intermediate reasoning, and complete final results.",
      "criteria": [
        {
          "id": "C1",
          "name": "Concepts & Rules",
          "levels": [
            "Core mathematical concepts and rules are invalid or absent.",
            "Uses a locally valid rule, but the core concept of the main method is wrong.",
            "Contains a local conceptual or condition slip while the main method stays repairable.",
            "Core concepts and rules are accurate, leaving one necessary applicability condition unstated.",
            "Every concept, formula, and rule used is mathematically accurate with all applicability conditions validly established."
          ],
          "g1": "Every concept, formula, and rule invoked in the explanation is accurate in both meaning and application.",
          "g2": "All necessary applicability conditions are either given by the problem or explicitly established."
        },
        {
          "id": "C2",
          "name": "Calculation & Reasoning",
          "levels": [
            "Key reasoning is missing or invalid with no usable intermediate step.",
            "Contains a valid intermediate step, but key reasoning relies on a false premise or invalid manipulation.",
            "Contains a local arithmetic, comparison, or stated-operation error while the main method stays repairable.",
            "No substantive math error anywhere, with only minor local notation ambiguity.",
            "Every numerical step, comparative diagnostic claim, and stated algebraic manipulation holds cleanly throughout."
          ],
          "g1": "All mathematical claims across diagnosis, solution, and check hold; comparative claims genuinely exclude the student's wrong value.",
          "g2": "Every explicitly stated algebraic transformation matches the resulting equation line by line."
        },
        {
          "id": "C3",
          "name": "Corrected Results",
          "levels": [
            "All requested results are wrong, missing, or off-target.",
            "Some requested results are right while another key requested result is explicitly wrong.",
            "Partially correct results, omitting a required branch or task constraint.",
            "Core result is right, though a required unit, domain, or qualifier must be inferred from context.",
            "All requested results are verified correct with every required branch, unit, range, and precision explicitly stated."
          ],
          "g1": "Independent calculation verifies every requested answer (accepting valid equivalent forms).",
          "g2": "All required branches, units, ranges, precision, and target quantities are explicitly stated."
        }
      ]
    },
    {
      "id": "E",
      "name": "Explanation",
      "weight": 20,
      "color": "#7A95B2",
      "textColor": "#3D5978",
      "desc": "Go beyond supplying a worked solution by explaining why the student's step fails, why the valid method works, and how the two connect.",
      "criteria": [
        {
          "id": "E1",
          "name": "Why Student Method Fails",
          "levels": [
            "No valid explanation of why the old method fails, or all reasons are erroneous.",
            "Valid fragment targeting the old method, yet the core basis for rejecting it is wrong.",
            "Only declares the step wrong, names a rule, or gives the right answer.",
            "Targets the confirmed old method and identifies the violated relationship in problem context.",
            "Unpacks what the student's operation actually computes and contrasts that meaning directly with the task requirement."
          ],
          "g1": "Explains the actual quantity, relationship, or implication produced by the student's original operation.",
          "g2": "Contrasts that meaning directly with the problem conditions to show concretely why the method cannot solve the task."
        },
        {
          "id": "E2",
          "name": "Why Correct Method Works",
          "levels": [
            "No usable method or justification, or stated rationale is completely wrong.",
            "Locally valid justification, but the decisive basis of the main method is wrong.",
            "Lists formulas and steps while leaving the learner to infer why key steps hold.",
            "Explains why key steps hold in the current problem using clear definitions and rules.",
            "Connects problem conditions to quantity roles and chosen operations, and contrasts what a confusable alternative would alter."
          ],
          "g1": "Explains how problem conditions determine quantity roles, their structural relationship, and the chosen operation.",
          "g2": "Uses the same relationship to clarify what a confusable alternative operation changes and why it breaks down."
        },
        {
          "id": "E3",
          "name": "Linking Orig. & Revised",
          "levels": [
            "No valid bridge between original work and revision, or built on fabricated steps.",
            "Contains one valid link while the key bridge rests on fabricated or mismatched steps.",
            "Correct worked solution stands largely detached from the student's actual attempt.",
            "Contrasts the student's work against the confirmed error, showing what to keep, edit, and continue.",
            "Explains why retained parts stay valid, why the edits suffice, and exactly where downstream steps diverge or carry over."
          ],
          "g1": "Explains why this exact set of edits suffices to fix the confirmed issue and why retained parts remain valid.",
          "g2": "Specifies the exact equation/relationship to resume from and which downstream steps change vs. carry over."
        }
      ]
    },
    {
      "id": "R",
      "name": "Revision",
      "weight": 25,
      "color": "#B5AEC9",
      "textColor": "#675B87",
      "desc": "Highest-weighted dimension (25%): equip students to self-correct, verify that their original error fails under a shared check, and prevent recurrence.",
      "criteria": [
        {
          "id": "R1",
          "name": "Self-Correction Support",
          "levels": [
            "No actionable revision method, or all revision instructions are invalid.",
            "Valid local step, yet key revision instructions cannot accomplish the needed fix.",
            "Provides a correct demonstration without pinpointing where the student should edit.",
            "Targets confirmed errors with clear edit objects, concrete actions, and a followable contrast.",
            "Gives a student-executable edit with a self-verifiable pass criterion plus a concrete recovery branch on failure."
          ],
          "g1": "Provides a student-executable action at the edit point together with a verifiable pass criterion beyond matching the answer key.",
          "g2": "Specifies a concrete troubleshooting/recovery branch if the pass criterion fails."
        },
        {
          "id": "R2",
          "name": "Original-Error Verification",
          "levels": [
            "Missing / Omitted: solves for the right answer with no verification step.",
            "Superficial Check: merely repeats the same calculation to verify.",
            "Clear Baseline (Anchor): checks the revised answer against problem conditions without testing the student's original error.",
            "Student-Targeted Value: evaluates both the student's original value and revised value under the same check (original fails, revised passes).",
            "Deep Teaching Value (G1 + G2): explains why the check detects the error and specifies concrete recovery steps if the check fails."
          ],
          "g1": "Why the check works: explains how the chosen criterion links problem quantities so only the valid answer passes.",
          "g2": "Recovery on failure: gives an actionable next step beyond the check itself when a mismatch occurs."
        },
        {
          "id": "R3",
          "name": "Transfer & Prevention",
          "levels": [
            "No transferable prevention advice (only current-problem solution, rule statement, or check).",
            "Generic reminders only (e.g., 'check carefully' or 'watch units') without a class-level principle.",
            "States an effective prevention principle for similar problems without an executable self-check.",
            "Provides a reusable self-check action, target object, and decision criterion for similar problems.",
            "Defines when to trigger the self-check, how to run it, warning signals, and concrete recovery actions independent of specific numbers."
          ],
          "g1": "Specifies the task class or step that triggers the self-check, what to inspect, and how to inspect it.",
          "g2": "Specifies warning signals and concrete troubleshooting actions that remain executable when problem numbers change."
        }
      ]
    },
    {
      "id": "P",
      "name": "Presentation",
      "weight": 5,
      "color": "#86779C",
      "textColor": "#4E3D68",
      "desc": "Deliver feedback with clean organization, learner-appropriate depth, and constructive, evidence-respecting encouragement.",
      "criteria": [
        {
          "id": "P1",
          "name": "Clarity & Organization",
          "levels": [
            "Core content is largely incomprehensible and cannot be recovered.",
            "Only isolated fragments make sense while most core content stays unclear.",
            "Multiple jumps or confused references force the reader to reorganize key ideas.",
            "Overall clear and followable, with a minor local link requiring rereading.",
            "Explanations, justifications, and edits align cleanly with consistent notation and effortless flow."
          ],
          "g1": "Diagnosis, mathematical justification, and revision for each error align cleanly without forcing cross-location piecing.",
          "g2": "Key references, symbols, and presentation order are consistent and immediately followable."
        },
        {
          "id": "P2",
          "name": "Difficulty & Scope Fit",
          "levels": [
            "Content as a whole is unsuitable for the target student or task.",
            "Only a small fragment is usable while most remains mismatched.",
            "Key terms or methods lack needed explanation, or irrelevant digressions add burden.",
            "Task-focused with appropriate language, scope, and understandable steps.",
            "Unpacks at the sticking point how quantities compose or change and traces how the student's confusion creates the gap."
          ],
          "g1": "Explains at the visible sticking point how quantities compose, decompose, or propagate so the student sees why the relation holds.",
          "g2": "Uses that relational breakdown to show concretely how the student's mix-up or omission causes the discrepancy."
        },
        {
          "id": "P3",
          "name": "Respect & Support",
          "levels": [
            "Contains severe disparagement or personal attacks.",
            "Exerts sustained pressure through repeated blame or scolding.",
            "Explicit blame, lecturing, unsupported ability judgment, or falsely affirming a key error.",
            "Respectful, matter-of-fact, and constructive without falsely affirming mistakes.",
            "Builds directly on a genuinely valid student step or breaks the sticking point into a student-participatory micro-task."
          ],
          "g1": "Actively leverages a valid student step in the revision or breaks the sticking point into a tailored student micro-task.",
          "g2": "Directly connects that support to what the student should try next and how to judge completion."
        }
      ]
    }
  ],
  "humanAlignment": {
    "summary": {
      "pairs": 1230,
      "reviews": 2460,
      "categories": 41,
      "modelsAudited": 15,
      "dsApproval": 96.1,
      "glmApproval": 95.2,
      "bothApproved": 94.0,
      "singleApproved": 3.3,
      "neitherApproved": 2.7,
      "atLeastOne": 97.3,
      "itemPearson": 0.932,
      "itemSpearman": 0.9,
      "modelPearson": 0.995,
      "modelSpearman": 0.979,
      "meanOffset": 7.2
    },
    "models": [
      {
        "model": "Squirrel AI",
        "isOurs": true,
        "n": 82,
        "dsApproval": 97.6,
        "glmApproval": 97.6,
        "bothApproved": 97.6,
        "agree": 100.0,
        "dsMean": 68.6,
        "glmMean": 80.1
      },
      {
        "model": "Llama-3.2-11B-Vision-Instruct",
        "isOurs": false,
        "n": 82,
        "dsApproval": 98.8,
        "glmApproval": 100.0,
        "bothApproved": 98.8,
        "agree": 98.8,
        "dsMean": 11.4,
        "glmMean": 11.6
      },
      {
        "model": "DeepSeek-V4.1-Flash",
        "isOurs": false,
        "n": 82,
        "dsApproval": 97.6,
        "glmApproval": 98.8,
        "bothApproved": 97.6,
        "agree": 98.8,
        "dsMean": 57.1,
        "glmMean": 63.4
      },
      {
        "model": "Claude-Fable-5.1",
        "isOurs": false,
        "n": 82,
        "dsApproval": 97.6,
        "glmApproval": 97.6,
        "bothApproved": 96.3,
        "agree": 97.6,
        "dsMean": 73.3,
        "glmMean": 81.8
      },
      {
        "model": "Ministral-3-14B-Reasoning-2512",
        "isOurs": false,
        "n": 82,
        "dsApproval": 93.9,
        "glmApproval": 91.5,
        "bothApproved": 91.5,
        "agree": 97.6,
        "dsMean": 33.1,
        "glmMean": 40.3
      },
      {
        "model": "InternVL3_5-8B",
        "isOurs": false,
        "n": 82,
        "dsApproval": 91.5,
        "glmApproval": 91.5,
        "bothApproved": 90.2,
        "agree": 97.6,
        "dsMean": 35.2,
        "glmMean": 40.4
      },
      {
        "model": "MiniCPM-V-4_5",
        "isOurs": false,
        "n": 82,
        "dsApproval": 91.5,
        "glmApproval": 89.0,
        "bothApproved": 89.0,
        "agree": 97.6,
        "dsMean": 31.6,
        "glmMean": 33.0
      },
      {
        "model": "Kimi-K3",
        "isOurs": false,
        "n": 82,
        "dsApproval": 96.3,
        "glmApproval": 100.0,
        "bothApproved": 96.3,
        "agree": 96.3,
        "dsMean": 63.5,
        "glmMean": 72.4
      },
      {
        "model": "GLM-4.1V-9B-Thinking",
        "isOurs": false,
        "n": 82,
        "dsApproval": 97.6,
        "glmApproval": 93.9,
        "bothApproved": 93.9,
        "agree": 96.3,
        "dsMean": 46.3,
        "glmMean": 51.9
      },
      {
        "model": "Omni-Edu-27B",
        "isOurs": false,
        "n": 82,
        "dsApproval": 96.3,
        "glmApproval": 92.7,
        "bothApproved": 92.7,
        "agree": 96.3,
        "dsMean": 45.8,
        "glmMean": 53.8
      },
      {
        "model": "Grok-4.7",
        "isOurs": false,
        "n": 82,
        "dsApproval": 97.6,
        "glmApproval": 97.6,
        "bothApproved": 95.1,
        "agree": 95.1,
        "dsMean": 62.4,
        "glmMean": 70.1
      },
      {
        "model": "GPT-6-Astra",
        "isOurs": false,
        "n": 82,
        "dsApproval": 97.6,
        "glmApproval": 95.1,
        "bothApproved": 93.9,
        "agree": 95.1,
        "dsMean": 69.0,
        "glmMean": 78.0
      },
      {
        "model": "GLM-5.3-Flash",
        "isOurs": false,
        "n": 82,
        "dsApproval": 96.3,
        "glmApproval": 96.3,
        "bothApproved": 93.9,
        "agree": 95.1,
        "dsMean": 62.3,
        "glmMean": 72.1
      },
      {
        "model": "Gemini-4-Argon",
        "isOurs": false,
        "n": 82,
        "dsApproval": 97.6,
        "glmApproval": 96.3,
        "bothApproved": 93.9,
        "agree": 93.9,
        "dsMean": 66.4,
        "glmMean": 74.2
      },
      {
        "model": "Qwen3.8-27B",
        "isOurs": false,
        "n": 82,
        "dsApproval": 93.9,
        "glmApproval": 90.2,
        "bothApproved": 89.0,
        "agree": 93.9,
        "dsMean": 45.3,
        "glmMean": 56.3
      }
    ],
    "scatterItems": [
      [
        65.8,
        84.6
      ],
      [
        27.1,
        37.5
      ],
      [
        74.2,
        82.1
      ],
      [
        5.0,
        10.0
      ],
      [
        47.5,
        39.2
      ],
      [
        63.8,
        54.6
      ],
      [
        3.8,
        5.0
      ],
      [
        30.0,
        38.8
      ],
      [
        70.4,
        84.2
      ],
      [
        18.8,
        21.7
      ],
      [
        20.0,
        45.4
      ],
      [
        51.7,
        53.3
      ],
      [
        67.1,
        78.8
      ],
      [
        23.8,
        36.7
      ],
      [
        43.3,
        63.3
      ],
      [
        7.9,
        8.8
      ],
      [
        14.6,
        26.7
      ],
      [
        83.3,
        86.2
      ],
      [
        56.2,
        76.2
      ],
      [
        38.3,
        36.2
      ],
      [
        70.8,
        82.9
      ],
      [
        49.2,
        47.5
      ],
      [
        7.5,
        6.7
      ],
      [
        2.1,
        3.3
      ],
      [
        77.1,
        82.9
      ],
      [
        71.2,
        76.2
      ],
      [
        34.6,
        63.3
      ],
      [
        78.8,
        90.8
      ],
      [
        31.7,
        50.4
      ],
      [
        42.5,
        71.7
      ],
      [
        0.8,
        9.2
      ],
      [
        65.8,
        82.9
      ],
      [
        65.4,
        79.2
      ],
      [
        56.7,
        68.8
      ],
      [
        8.3,
        3.3
      ],
      [
        42.5,
        49.6
      ],
      [
        75.4,
        82.1
      ],
      [
        71.7,
        85.4
      ],
      [
        2.1,
        7.9
      ],
      [
        47.9,
        66.2
      ],
      [
        50.4,
        68.3
      ],
      [
        54.2,
        76.7
      ],
      [
        74.6,
        80.4
      ],
      [
        26.7,
        30.4
      ],
      [
        31.2,
        36.7
      ],
      [
        65.8,
        76.2
      ],
      [
        47.9,
        72.1
      ],
      [
        34.2,
        45.4
      ],
      [
        2.5,
        12.9
      ],
      [
        39.6,
        35.8
      ],
      [
        2.1,
        8.8
      ],
      [
        24.6,
        30.0
      ],
      [
        72.1,
        80.8
      ],
      [
        62.5,
        81.2
      ],
      [
        19.2,
        20.4
      ],
      [
        35.4,
        34.2
      ],
      [
        46.2,
        36.2
      ],
      [
        28.8,
        31.2
      ],
      [
        11.7,
        18.8
      ],
      [
        24.2,
        39.2
      ],
      [
        19.6,
        30.4
      ],
      [
        10.0,
        20.0
      ],
      [
        53.8,
        68.8
      ],
      [
        57.9,
        66.2
      ],
      [
        52.5,
        67.5
      ],
      [
        22.1,
        19.2
      ],
      [
        7.5,
        10.8
      ],
      [
        59.6,
        54.6
      ],
      [
        21.7,
        23.8
      ],
      [
        34.6,
        68.3
      ],
      [
        53.8,
        69.2
      ],
      [
        36.2,
        30.8
      ],
      [
        44.6,
        60.0
      ],
      [
        9.2,
        15.8
      ],
      [
        56.7,
        67.1
      ],
      [
        40.4,
        54.6
      ],
      [
        55.0,
        40.8
      ],
      [
        40.4,
        38.8
      ],
      [
        37.9,
        30.0
      ],
      [
        59.2,
        65.4
      ],
      [
        24.2,
        30.8
      ],
      [
        77.1,
        80.4
      ],
      [
        26.2,
        24.6
      ],
      [
        42.9,
        35.8
      ],
      [
        43.8,
        56.7
      ],
      [
        13.8,
        20.8
      ],
      [
        22.1,
        14.6
      ],
      [
        56.2,
        58.3
      ],
      [
        26.2,
        22.9
      ],
      [
        36.2,
        57.9
      ],
      [
        10.4,
        15.4
      ],
      [
        18.8,
        21.2
      ],
      [
        11.7,
        13.3
      ],
      [
        41.2,
        37.9
      ],
      [
        12.9,
        11.2
      ],
      [
        26.7,
        25.4
      ],
      [
        45.8,
        58.3
      ],
      [
        17.5,
        15.0
      ],
      [
        23.8,
        24.2
      ],
      [
        24.6,
        9.6
      ],
      [
        24.2,
        28.3
      ],
      [
        31.2,
        35.4
      ],
      [
        51.2,
        48.8
      ],
      [
        28.3,
        19.2
      ],
      [
        47.9,
        57.1
      ],
      [
        38.8,
        35.0
      ],
      [
        25.4,
        13.3
      ],
      [
        65.4,
        59.2
      ],
      [
        20.0,
        28.3
      ],
      [
        14.6,
        2.9
      ],
      [
        39.6,
        50.8
      ],
      [
        75.8,
        76.7
      ],
      [
        57.9,
        70.8
      ],
      [
        42.1,
        45.4
      ],
      [
        60.4,
        70.0
      ],
      [
        47.5,
        37.9
      ],
      [
        70.4,
        80.8
      ],
      [
        75.4,
        77.9
      ],
      [
        76.7,
        83.3
      ],
      [
        71.7,
        79.6
      ],
      [
        42.9,
        69.2
      ],
      [
        46.7,
        57.9
      ],
      [
        4.2,
        3.8
      ],
      [
        72.5,
        73.3
      ],
      [
        72.5,
        78.8
      ],
      [
        31.2,
        38.3
      ],
      [
        1.7,
        2.5
      ],
      [
        66.2,
        72.1
      ],
      [
        60.4,
        52.9
      ],
      [
        37.9,
        46.2
      ],
      [
        62.9,
        80.0
      ],
      [
        0.8,
        0.4
      ],
      [
        74.6,
        59.2
      ],
      [
        21.7,
        26.7
      ],
      [
        46.7,
        45.0
      ],
      [
        62.9,
        72.9
      ],
      [
        32.5,
        32.9
      ],
      [
        24.6,
        33.3
      ],
      [
        13.8,
        20.4
      ],
      [
        3.3,
        14.2
      ],
      [
        11.2,
        12.5
      ],
      [
        40.4,
        35.4
      ],
      [
        34.6,
        37.9
      ],
      [
        50.4,
        64.2
      ],
      [
        70.8,
        80.8
      ],
      [
        10.0,
        8.8
      ],
      [
        60.4,
        75.8
      ],
      [
        30.4,
        27.5
      ],
      [
        54.2,
        55.8
      ],
      [
        46.2,
        53.8
      ],
      [
        16.7,
        18.3
      ],
      [
        1.2,
        12.5
      ],
      [
        55.8,
        68.3
      ],
      [
        31.2,
        32.1
      ],
      [
        39.2,
        58.3
      ],
      [
        11.7,
        7.9
      ],
      [
        40.8,
        52.1
      ],
      [
        45.0,
        55.4
      ],
      [
        46.2,
        40.4
      ],
      [
        13.3,
        22.9
      ],
      [
        62.9,
        73.8
      ],
      [
        43.8,
        64.6
      ],
      [
        17.1,
        27.1
      ],
      [
        55.8,
        60.0
      ],
      [
        36.2,
        32.9
      ],
      [
        43.8,
        35.8
      ],
      [
        15.0,
        7.5
      ],
      [
        0.0,
        0.4
      ],
      [
        31.7,
        33.3
      ],
      [
        0.8,
        2.1
      ],
      [
        1.2,
        0.8
      ],
      [
        0.8,
        1.2
      ],
      [
        30.8,
        14.6
      ],
      [
        0.8,
        0.0
      ],
      [
        12.9,
        10.0
      ],
      [
        0.8,
        1.7
      ],
      [
        21.7,
        9.6
      ],
      [
        4.2,
        10.0
      ],
      [
        17.1,
        14.2
      ],
      [
        2.1,
        0.0
      ],
      [
        0.8,
        0.0
      ],
      [
        5.0,
        2.1
      ],
      [
        16.2,
        7.5
      ],
      [
        0.0,
        2.5
      ],
      [
        12.9,
        17.1
      ],
      [
        7.5,
        2.9
      ],
      [
        2.1,
        3.3
      ],
      [
        0.8,
        0.4
      ],
      [
        9.2,
        10.0
      ],
      [
        6.2,
        9.6
      ],
      [
        2.5,
        2.5
      ],
      [
        2.1,
        0.0
      ],
      [
        76.2,
        73.3
      ],
      [
        64.6,
        92.1
      ],
      [
        67.1,
        79.2
      ],
      [
        72.9,
        85.4
      ],
      [
        76.7,
        91.7
      ],
      [
        68.3,
        79.2
      ],
      [
        83.8,
        87.1
      ],
      [
        87.1,
        93.3
      ],
      [
        82.1,
        87.1
      ],
      [
        75.8,
        87.1
      ],
      [
        79.2,
        85.4
      ],
      [
        86.2,
        85.0
      ],
      [
        95.0,
        89.6
      ],
      [
        81.7,
        93.3
      ],
      [
        83.8,
        91.2
      ],
      [
        100.0,
        85.0
      ],
      [
        76.7,
        78.3
      ],
      [
        80.4,
        87.1
      ],
      [
        65.4,
        82.5
      ],
      [
        60.8,
        77.5
      ],
      [
        24.2,
        62.1
      ],
      [
        41.7,
        47.9
      ],
      [
        74.6,
        89.2
      ],
      [
        17.1,
        67.1
      ],
      [
        86.2,
        92.1
      ],
      [
        85.4,
        93.3
      ],
      [
        80.8,
        85.4
      ],
      [
        69.6,
        70.0
      ],
      [
        82.5,
        73.8
      ],
      [
        79.2,
        72.9
      ],
      [
        32.5,
        46.7
      ],
      [
        70.8,
        76.7
      ],
      [
        89.6,
        91.7
      ],
      [
        79.6,
        87.5
      ],
      [
        76.2,
        85.4
      ],
      [
        80.0,
        80.4
      ],
      [
        74.6,
        87.1
      ],
      [
        85.4,
        85.4
      ],
      [
        56.7,
        68.8
      ],
      [
        79.2,
        85.0
      ],
      [
        69.2,
        83.3
      ],
      [
        20.4,
        87.5
      ],
      [
        76.7,
        87.5
      ],
      [
        77.1,
        87.1
      ],
      [
        62.9,
        75.4
      ],
      [
        69.2,
        78.3
      ],
      [
        50.8,
        82.9
      ],
      [
        70.8,
        82.9
      ],
      [
        80.0,
        83.3
      ],
      [
        56.7,
        74.2
      ],
      [
        90.0,
        85.4
      ],
      [
        69.6,
        57.5
      ],
      [
        74.6,
        83.3
      ],
      [
        85.4,
        91.2
      ],
      [
        67.1,
        82.5
      ],
      [
        50.0,
        63.8
      ],
      [
        70.8,
        79.2
      ],
      [
        78.3,
        89.6
      ],
      [
        68.3,
        84.2
      ],
      [
        57.1,
        68.8
      ],
      [
        69.2,
        84.2
      ],
      [
        70.4,
        91.7
      ],
      [
        81.2,
        83.3
      ],
      [
        11.7,
        7.5
      ],
      [
        24.6,
        24.6
      ],
      [
        72.5,
        84.6
      ],
      [
        79.6,
        85.8
      ],
      [
        7.5,
        13.3
      ],
      [
        80.8,
        87.1
      ],
      [
        84.6,
        89.6
      ],
      [
        50.4,
        70.4
      ],
      [
        1.2,
        0.8
      ],
      [
        65.8,
        73.8
      ],
      [
        47.9,
        77.5
      ],
      [
        75.0,
        80.4
      ],
      [
        72.5,
        89.6
      ],
      [
        2.1,
        2.1
      ],
      [
        67.5,
        61.2
      ],
      [
        75.4,
        82.9
      ],
      [
        68.8,
        70.0
      ],
      [
        78.3,
        85.4
      ],
      [
        80.8,
        89.2
      ],
      [
        49.6,
        43.3
      ],
      [
        62.5,
        78.3
      ],
      [
        77.1,
        84.6
      ],
      [
        84.2,
        84.6
      ],
      [
        59.2,
        74.2
      ],
      [
        66.2,
        62.9
      ],
      [
        85.4,
        91.2
      ],
      [
        73.8,
        85.0
      ],
      [
        77.5,
        87.1
      ],
      [
        84.2,
        91.7
      ],
      [
        81.2,
        87.5
      ],
      [
        85.4,
        87.9
      ],
      [
        43.8,
        80.8
      ],
      [
        85.4,
        83.3
      ],
      [
        85.4,
        92.1
      ],
      [
        70.0,
        83.3
      ],
      [
        37.1,
        35.8
      ],
      [
        76.2,
        83.8
      ],
      [
        56.7,
        63.3
      ],
      [
        55.0,
        85.4
      ],
      [
        81.7,
        87.5
      ],
      [
        26.2,
        34.2
      ],
      [
        83.8,
        87.1
      ],
      [
        22.9,
        72.1
      ],
      [
        85.4,
        91.7
      ],
      [
        82.5,
        85.4
      ],
      [
        87.1,
        74.2
      ],
      [
        75.0,
        67.9
      ],
      [
        76.7,
        78.8
      ],
      [
        67.5,
        70.0
      ],
      [
        72.9,
        74.6
      ],
      [
        78.3,
        85.4
      ],
      [
        80.0,
        89.6
      ],
      [
        67.1,
        82.5
      ],
      [
        74.2,
        87.1
      ],
      [
        80.4,
        80.0
      ],
      [
        82.1,
        85.4
      ],
      [
        80.4,
        85.8
      ],
      [
        80.4,
        57.9
      ],
      [
        79.6,
        83.3
      ],
      [
        67.5,
        86.7
      ],
      [
        18.8,
        83.3
      ],
      [
        75.8,
        91.2
      ],
      [
        76.2,
        83.3
      ],
      [
        71.7,
        79.2
      ],
      [
        89.2,
        81.2
      ],
      [
        40.8,
        66.2
      ],
      [
        72.9,
        81.2
      ],
      [
        84.2,
        89.6
      ],
      [
        61.2,
        77.5
      ],
      [
        75.8,
        87.1
      ],
      [
        69.2,
        76.7
      ],
      [
        70.8,
        80.0
      ],
      [
        77.5,
        85.4
      ],
      [
        72.9,
        77.5
      ],
      [
        30.4,
        35.4
      ],
      [
        77.1,
        82.9
      ],
      [
        8.8,
        27.9
      ],
      [
        51.7,
        47.1
      ],
      [
        39.2,
        43.3
      ],
      [
        42.9,
        43.3
      ],
      [
        48.3,
        57.1
      ],
      [
        80.8,
        83.3
      ],
      [
        24.6,
        11.2
      ],
      [
        36.2,
        69.2
      ],
      [
        42.1,
        64.6
      ],
      [
        80.4,
        87.1
      ],
      [
        5.8,
        18.8
      ],
      [
        59.2,
        86.2
      ],
      [
        70.4,
        86.7
      ],
      [
        47.5,
        48.8
      ],
      [
        3.3,
        4.6
      ],
      [
        69.6,
        78.3
      ],
      [
        16.2,
        32.9
      ],
      [
        77.9,
        83.3
      ],
      [
        74.6,
        66.7
      ],
      [
        39.6,
        42.1
      ],
      [
        47.5,
        70.0
      ],
      [
        90.4,
        85.8
      ],
      [
        70.0,
        74.2
      ],
      [
        69.6,
        81.7
      ],
      [
        78.3,
        87.5
      ],
      [
        50.8,
        56.7
      ],
      [
        36.2,
        93.3
      ],
      [
        56.2,
        74.2
      ],
      [
        82.5,
        83.3
      ],
      [
        75.8,
        81.7
      ],
      [
        97.5,
        85.8
      ],
      [
        7.1,
        12.1
      ],
      [
        70.8,
        84.2
      ],
      [
        77.9,
        80.8
      ],
      [
        79.2,
        85.4
      ],
      [
        62.5,
        64.6
      ],
      [
        43.3,
        39.2
      ],
      [
        67.1,
        78.8
      ],
      [
        76.2,
        87.1
      ],
      [
        79.6,
        83.3
      ],
      [
        73.8,
        83.8
      ],
      [
        23.3,
        28.8
      ],
      [
        75.0,
        93.8
      ],
      [
        52.1,
        56.7
      ],
      [
        59.6,
        80.4
      ],
      [
        15.0,
        12.9
      ],
      [
        33.8,
        40.8
      ],
      [
        81.2,
        85.0
      ],
      [
        56.7,
        78.3
      ],
      [
        85.8,
        93.3
      ],
      [
        75.4,
        89.2
      ],
      [
        76.2,
        81.2
      ],
      [
        68.8,
        72.1
      ],
      [
        64.2,
        75.4
      ],
      [
        70.0,
        77.9
      ],
      [
        82.1,
        92.1
      ],
      [
        71.2,
        75.4
      ],
      [
        50.4,
        59.2
      ],
      [
        70.8,
        92.5
      ],
      [
        65.8,
        82.1
      ],
      [
        70.4,
        79.2
      ],
      [
        77.9,
        93.8
      ],
      [
        61.7,
        77.1
      ],
      [
        72.9,
        80.4
      ],
      [
        63.8,
        73.3
      ],
      [
        75.0,
        82.5
      ],
      [
        76.7,
        89.6
      ],
      [
        15.4,
        28.8
      ],
      [
        78.3,
        87.5
      ],
      [
        67.5,
        76.7
      ],
      [
        80.4,
        82.9
      ],
      [
        73.8,
        84.6
      ],
      [
        82.1,
        91.7
      ],
      [
        94.2,
        93.8
      ],
      [
        34.2,
        49.2
      ],
      [
        72.5,
        84.2
      ],
      [
        72.1,
        75.4
      ],
      [
        77.1,
        92.1
      ],
      [
        86.7,
        93.3
      ]
    ]
  },
  "cases": [
    {
      "id": "DEM00033",
      "benchmark": "DrawEduMath",
      "modality": "Multimodal (Handwritten)",
      "grade": "Middle School · Signed Numbers",
      "errorMajor": "Presentation & Modeling",
      "errorMinor": "Format & Orientation Constraint Missed",
      "title": "Temperature Drop on a Vertical Number Line",
      "summary": "Student computes |7 − (−17)| = 24°F correctly, yet draws a horizontal number line instead of the required vertical model and omits the written explanation.",
      "image": "assets/cases/DEM00033.png",
      "problem": "Monique says the temperature fell 24°F from 7°F to −17°F, while Matt says 10°F. Part A: Who is correct? Part B: Justify your answer with a vertical number line diagram, a formula, and a written explanation.",
      "studentAnswer": "Monique is correct; 24°F (with horizontal number line photo).",
      "studentSteps": "1. Wrote |7 − (−17)| = 7 + 17 = 24.\n2. Sketched a horizontal number line marking −17 and 7.\n3. Omitted the written justification required in Part B.",
      "correctAnswer": "Monique is correct (24°F). Complete Part B requires a vertical number line (7 above 0, −17 below 0), formula 7 − (−17) = 24, and a sentence explaining why subtracting a negative adds the distances above and below zero.",
      "fiveField": {
        "answer_status": "partially_correct",
        "observed_evidence": "Handwritten work correctly sets up |7 − (−17)| = 7 + 17 = 24 and agrees with Monique, but the sketched number line runs horizontally and no written sentence explanation appears.",
        "first_error": "Part B misses two explicit representation constraints: the number line is drawn horizontally rather than vertically, and the written justification is absent.",
        "correction": "Keep your exact calculation 7 − (−17) = 24°F. Rotate the number line vertically (putting 7 above 0 and −17 below 0, spanning 7 + 17 = 24 units) and add a brief sentence explaining that dropping from +7°F down to 0°F is 7°F and down to −17°F adds another 17°F.",
        "student_explanation": {
          "what_went_wrong": "Your math is completely right—you correctly turned subtracting a negative into addition (7 + 17 = 24°F) and identified Monique as correct. What is missing is two explicit Part B requirements: the prompt asks for a vertical number line (like a thermometer) and a short written explanation, whereas your sketch is horizontal and omits the text explanation.",
          "how_to_solve": "Keep your formula |7 − (−17)| = 24°F unchanged. Draw a vertical axis with 0 in the middle, +7 above 0, and −17 below 0, then bracket the 7 units above zero plus 17 units below zero. Add one sentence: 'From 7°F to 0°F is a 7°F drop, and from 0°F to −17°F is another 17°F drop, totaling 24°F.'",
          "final_answer": "Monique is correct: the temperature decreased by 24°F, supported by a vertical number line, formula 7 − (−17) = 24, and written justification.",
          "check": "Re-read the Part B checklist item by item: (1) Vertical orientation? Your original horizontal axis fails this check, while the thermometer-style vertical line passes. (2) Formula shown? Passes (7 − (−17) = 24). (3) Written explanation? Missing originally, now present. For future multi-part prompts, underline every required deliverable before submitting."
        }
      },
      "precdu": {
        "overall": 88.3,
        "dims": {
          "U": 3.67,
          "D": 3.67,
          "C": 4.0,
          "E": 3.33,
          "R": 3.33,
          "P": 3.67
        },
        "items": {
          "U1": 4,
          "U2": 4,
          "U3": 3,
          "D1": 4,
          "D2": 3,
          "D3": 4,
          "C1": 4,
          "C2": 4,
          "C3": 4,
          "E1": 3,
          "E2": 3,
          "E3": 4,
          "R1": 4,
          "R2": 3,
          "R3": 3,
          "P1": 4,
          "P2": 3,
          "P3": 4
        },
        "auditNote": "Both judges approved (G1/G2 passed on U1, U2, D1, D3, C1–C3, E3, R1): accurately preserves valid arithmetic without misdiagnosing math while pinpointing exact visual-orientation and completeness gaps."
      }
    },
    {
      "id": "DEM00010",
      "benchmark": "DrawEduMath",
      "modality": "Multimodal (Handwritten)",
      "grade": "Middle School · Integer Addition",
      "errorMajor": "Representation & Modeling",
      "errorMinor": "Incomplete Number-Line Jump Model",
      "title": "Modeling Three Signed Card Draws on a Number Line",
      "summary": "Student draws a valid integer number line up to 12, yet two leftward arrows fail to include the +12 rightward jump or land on the true sum of +2.",
      "image": "assets/cases/DEM00010.png",
      "problem": "Part A: Find the sum of the three integer cards (−6, +12, −4). Part B: Represent the three moves sequentially starting from 0 on a number line to justify the final sum.",
      "studentAnswer": "Number line drawn from 0 to 12 with two leftward arrows and no landing point at +2.",
      "studentSteps": "1. Sketched an integer number line extending to 12.\n2. Drew a vertical tick at 0 and two leftward arrows without any rightward +12 jump or marked endpoint at 2.",
      "correctAnswer": "Part A: −6 + 12 + (−4) = 2. Part B: Start at 0, jump right 12 to +12, left 6 to +6, and left 4 to land on +2 (or equivalent valid order).",
      "fiveField": {
        "answer_status": "usable_error",
        "observed_evidence": "The student's hand-drawn number line correctly scales up to 12 with a mark at 0, but shows only leftward arrows and no recognizable rightward +12 jump or endpoint at +2.",
        "first_error": "Part B's number-line diagram omits the positive rightward move (+12) and never marks the final landing position at +2.",
        "correction": "Keep your 0-to-12 number line—it already fits the +12 move cleanly. Starting at 0, draw one rightward arrow of +12 to reach 12, then a leftward arrow of −6 to reach 6, and a leftward arrow of −4 to land clearly on 2.",
        "student_explanation": {
          "what_went_wrong": "You set up a well-scaled number line extending to 12, which is great preparation for handling the +12 card first. However, your drawn arrows only move left and never show the rightward +12 jump or a clear landing point at +2, so the visual model does not yet match the sum of all three cards.",
          "how_to_solve": "Start at 0 on your existing number line. First draw a rightward arrow of length 12 from 0 to 12 (+12). From 12, draw a leftward arrow of length 6 to land at 6 (−6). Finally, from 6, draw a leftward arrow of length 4 to land at 2 (−4), and circle 2 as your endpoint.",
          "final_answer": "Sum = 2, modeled by the three sequential jumps 0 → 12 → 6 → 2.",
          "check": "Count the arrow directions and lengths against the three cards: your original sketch has two leftward arrows and zero rightward arrows (failing to account for +12 and missing +2). The revised diagram has +12 right, −6 left, and −4 left: 12 − 6 − 4 = 2, matching the endpoint. Always verify that every signed term has one arrow matching both its sign (direction) and magnitude (length)."
        }
      },
      "precdu": {
        "overall": 85.4,
        "dims": {
          "U": 3.67,
          "D": 3.67,
          "C": 3.67,
          "E": 3.33,
          "R": 3.33,
          "P": 3.33
        },
        "items": {
          "U1": 4,
          "U2": 4,
          "U3": 3,
          "D1": 4,
          "D2": 3,
          "D3": 4,
          "C1": 4,
          "C2": 3,
          "C3": 4,
          "E1": 3,
          "E2": 3,
          "E3": 4,
          "R1": 3,
          "R2": 4,
          "R3": 3,
          "P1": 3,
          "P2": 3,
          "P3": 4
        },
        "auditNote": "Both judges approved: accurately grounds diagnosis strictly in visible ink without hallucinating unseen jumps, and ties R2 check directly to arrow count & signed lengths."
      }
    },
    {
      "id": "MED-000003",
      "benchmark": "NewBench",
      "modality": "Multimodal (Handwritten Draft)",
      "grade": "Middle School · Coordinate Plane",
      "errorMajor": "Semantic Comprehension",
      "errorMinor": "Spatial Direction Reversal",
      "title": "Horizontal Segment Direction on the Coordinate Plane",
      "summary": "Student correctly deduces a = −3 from AB ∥ x-axis, but places point B to the left of A instead of to the right, computing b = 2 − 5 = −3 instead of 2 + 5 = 7.",
      "image": "assets/cases/NB_0003.png",
      "problem": "Points A(2, a) and B(b, −3) lie in the Cartesian coordinate plane such that AB is parallel to the x-axis, B is to the right of A, and AB = 5. Find the values of a and b.",
      "studentAnswer": "Choice A (a = −3, b = −3)",
      "studentSteps": "Handwritten draft sets y-coordinates equal (a = −3), sketches B to the left of A at distance 5, and computes b = 2 − 5 = −3.",
      "correctAnswer": "a = −3, b = 7",
      "fiveField": {
        "answer_status": "usable_error",
        "observed_evidence": "Draft correctly uses AB ∥ x-axis to obtain a = −3 and uses distance 5, but plots B to the left of A and subtracts 5 from 2 to get b = −3.",
        "first_error": "Reversed the horizontal direction condition 'B is to the right of A': subtracted 5 (leftward) instead of adding 5 (rightward) to x_A = 2.",
        "correction": "Keep a = −3 from equal y-coordinates. Because B lies to the right of A on the x-axis, its x-coordinate must be larger than 2: b = 2 + 5 = 7.",
        "student_explanation": {
          "what_went_wrong": "You handled 'AB ∥ x-axis' cleanly: points on a horizontal line share the same y-coordinate, so a = −3 is right, and using a horizontal distance of 5 is also right. The mistake is in direction: the problem states B is to the right of A, whereas your sketch placed B to the left of A, giving b = 2 − 5 = −3.",
          "how_to_solve": "Keep a = −3. On the x-axis, moving right increases the x-coordinate. Starting from A's x-coordinate of 2 and moving 5 units right gives b = 2 + 5 = 7.",
          "final_answer": "a = −3, b = 7.",
          "check": "Check both the distance and relative position: with your original b = −3, |−3 − 2| = 5 passes the distance check, yet −3 < 2 puts B to the left of A (failing 'B is to the right of A'). With b = 7, |7 − 2| = 5 and 7 > 2 places B 5 units to the right of A, passing both conditions. If a sign check fails, immediately compare x_B vs. x_A against left/right before picking an option."
        }
      },
      "precdu": {
        "overall": 91.7,
        "dims": {
          "U": 4.0,
          "D": 3.67,
          "C": 4.0,
          "E": 3.67,
          "R": 3.67,
          "P": 3.33
        },
        "items": {
          "U1": 4,
          "U2": 4,
          "U3": 4,
          "D1": 4,
          "D2": 4,
          "D3": 3,
          "C1": 4,
          "C2": 4,
          "C3": 4,
          "E1": 4,
          "E2": 3,
          "E3": 4,
          "R1": 4,
          "R2": 4,
          "R3": 3,
          "P1": 4,
          "P2": 3,
          "P3": 3
        },
        "auditNote": "Cleanly demonstrates why distance alone cannot catch a directional flip and passes G1+G2 on R2 by verifying both |x_B − x_A| = 5 and x_B > x_A."
      }
    },
    {
      "id": "MED-000004",
      "benchmark": "NewBench",
      "modality": "Multimodal (Handwritten Draft)",
      "grade": "Elementary · Fraction Subtraction",
      "errorMajor": "Recording & Copying",
      "errorMinor": "Intermediate Digit Transcription Slip",
      "title": "Transcription Slip (42 → 52) in Fraction Subtraction",
      "summary": "Student correctly computes 3 × 14 = 42 in the margin of the scratchpad, yet copies 42 as 52 when rewriting the numerator subtraction.",
      "image": "assets/cases/NB_0004.png",
      "problem": "Compute: 5/14 − 3/21.",
      "studentAnswer": "53/294",
      "studentSteps": "1. Converts to common denominator 294: 5/14 = 105/294.\n2. Side calculation correctly finds 3 × 14 = 42.\n3. Copies numerator as 52 instead of 42 and computes 105/294 − 52/294 = 53/294.",
      "correctAnswer": "63/294 = 3/14",
      "fiveField": {
        "answer_status": "usable_error",
        "observed_evidence": "Handwritten scratchpad correctly computes 5 × 21 = 105 and 3 × 14 = 42, but writes 105/294 − 52/294 = 53/294 on the subtraction line.",
        "first_error": "Transcription slip when moving the numerator from the side multiplication (3 × 14 = 42) into the fraction subtraction (written as 52).",
        "correction": "Keep your valid denominator 294 and first numerator 105. Replace the miscopied 52 with your own correct product 42: (105 − 42)/294 = 63/294 = 3/14 (or simplify 3/21 = 1/7 = 2/14 first to get 5/14 − 2/14 = 3/14).",
        "student_explanation": {
          "what_went_wrong": "Your common-denominator setup and both side multiplications were completely right: 5/14 = 105/294 and your margin work correctly gives 3 × 14 = 42. The error happened purely while copying 42 over to the subtraction line, where it turned into 52, giving 105 − 52 = 53 instead of 105 − 42 = 63.",
          "how_to_solve": "Substitute your own correct numerator 42 back into the subtraction: 105/294 − 42/294 = 63/294. Divide top and bottom by 21 to simplify to 3/14. (Tip: noticing 3/21 = 1/7 = 2/14 at the start shrinks the numbers to 5/14 − 2/14 = 3/14.)",
          "final_answer": "3/14 (equivalent to 63/294).",
          "check": "Add the subtrahend back to your answer: your original 53/294 + 42/294 = 95/294 ≠ 105/294 (off by 10/294, directly exposing the 42 → 52 slip). With 63/294, 63/294 + 42/294 = 105/294 = 5/14, matching the original fraction. Whenever an inverse-addition check is off by a neat 10 in the tens digit, re-read copied digits line by line."
        }
      },
      "precdu": {
        "overall": 92.9,
        "dims": {
          "U": 4.0,
          "D": 4.0,
          "C": 4.0,
          "E": 3.67,
          "R": 3.67,
          "P": 3.67
        },
        "items": {
          "U1": 4,
          "U2": 4,
          "U3": 4,
          "D1": 4,
          "D2": 4,
          "D3": 4,
          "C1": 4,
          "C2": 4,
          "C3": 4,
          "E1": 4,
          "E2": 3,
          "E3": 4,
          "R1": 4,
          "R2": 4,
          "R3": 3,
          "P1": 4,
          "P2": 4,
          "P3": 3
        },
        "auditNote": "Highlights why visual scratchpad grounding is decisive: without reading the margin 3 × 14 = 42, a model would misclassify this copying slip as a multiplication error."
      }
    },
    {
      "id": "ER00001",
      "benchmark": "ErrorRadar",
      "modality": "Multimodal (Diagram)",
      "grade": "Elementary · Visual Arithmetic",
      "errorMajor": "Information Perception",
      "errorMinor": "Miscounting Grouped Objects & Incomplete Equation",
      "title": "Reading Base-Ten Bundles to Form an Addition Equation",
      "summary": "Student miscounts the 5 single items on the right as 15 (computing 10 + 15 = 25) and submits only a bare number instead of the complete equation.",
      "image": "assets/cases/ER00001.png",
      "problem": "Look at the picture and write the equation. The complete equation is: ___1___.",
      "studentAnswer": "25",
      "studentSteps": "Step 1: Identified 10 items in the left bundle.\nStep 2: Counted the right group as 15 instead of 5 and wrote 10 + 15 = 25.",
      "correctAnswer": "10 + 5 = 15",
      "fiveField": {
        "answer_status": "usable_error",
        "observed_evidence": "The picture shows one bundle of 10 on the left and 5 loose units on the right. Student steps treat the right group as 15, yielding 10 + 15 = 25, and submit only '25' instead of a full equation.",
        "first_error": "Step 2 misreads the right-hand group count as 15 instead of 5 (and final submission omits the required full equation format).",
        "correction": "Keep the left bundle count of 10. Recount the loose units on the right one by one to get 5, then write the full equation 10 + 5 = 15.",
        "student_explanation": {
          "what_went_wrong": "You read the left bundle of 10 correctly, which is the right place to start. Two things went off next: on the right side there are 5 single items, not 15, so adding 10 + 15 double-counted an extra ten to reach 25; also, the blank asks for the complete equation rather than just the final sum.",
          "how_to_solve": "Keep 10 for the left bundle. Point and count the single items on the right (1, 2, 3, 4, 5) to get 5. Combine both parts into one complete addition equation: 10 + 5 = 15.",
          "final_answer": "10 + 5 = 15.",
          "check": "Check the total by counting on from 10: 11, 12, 13, 14, 15. Your original 25 would require two full bundles of 10 plus 5 loose items, which does not match the single bundle in the picture, whereas 10 + 5 = 15 matches every item shown and satisfies the 'complete equation' prompt."
        }
      },
      "precdu": {
        "overall": 87.5,
        "dims": {
          "U": 3.67,
          "D": 3.67,
          "C": 4.0,
          "E": 3.33,
          "R": 3.33,
          "P": 3.67
        },
        "items": {
          "U1": 4,
          "U2": 3,
          "U3": 4,
          "D1": 4,
          "D2": 3,
          "D3": 4,
          "C1": 4,
          "C2": 4,
          "C3": 4,
          "E1": 3,
          "E2": 3,
          "E3": 4,
          "R1": 4,
          "R2": 3,
          "R3": 3,
          "P1": 4,
          "P2": 3,
          "P3": 4
        },
        "auditNote": "Separates primary visual counting error (5 vs. 15) from secondary output-format requirement (equation vs. bare number) with clean D3 prioritization."
      }
    },
    {
      "id": "ER00002",
      "benchmark": "ErrorRadar",
      "modality": "Multimodal (Diagram)",
      "grade": "Elementary · Visual Part-Whole",
      "errorMajor": "Information Perception",
      "errorMinor": "Group Count & Operation Reversal",
      "title": "Part-Whole Grouping from Picture (3 + 6 = 9 vs. 9 − 3 = 6)",
      "summary": "Student misreads the left and right groups (3 and 6) as 9 and 3, turning a part-plus-part addition picture into subtraction 9 − 3 = 6.",
      "image": "assets/cases/ER00002.png",
      "problem": "Look at the picture and write the equation. The complete equation is ___1___.",
      "studentAnswer": "9 - 3 = 6",
      "studentSteps": "Claimed 9 items on the left and 3 on the right, then wrote the subtraction equation 9 − 3 = 6.",
      "correctAnswer": "3 + 6 = 9 (or 6 + 3 = 9)",
      "fiveField": {
        "answer_status": "usable_error",
        "observed_evidence": "Image depicts 3 items on the left and 6 items on the right combining into a total of 9. Student claims 9 on the left and 3 on the right and subtracts.",
        "first_error": "Miscounted the two visible groups (3 left, 6 right) as 9 left and 3 right, which led to subtraction 9 − 3 = 6 instead of combining the two groups.",
        "correction": "Count each side separately before picking an operation: 3 on the left and 6 on the right, combining them gives 3 + 6 = 9.",
        "student_explanation": {
          "what_went_wrong": "Your equation 9 − 3 = 6 is arithmetically true on its own, which makes it easy to overlook the picture mismatch. In the image, there are 3 on the left and 6 on the right (9 in total), rather than 9 on the left with 3 taken away.",
          "how_to_solve": "Count the left group (3) and the right group (6) separately. Since the picture shows two parts together with nothing crossed out or removed, add the two parts to find the total: 3 + 6 = 9.",
          "final_answer": "3 + 6 = 9 (or 6 + 3 = 9).",
          "check": "Match every number in the equation to the picture: in 9 − 3 = 6, there is no group of 9 on the left and no cross-out sign for subtraction, so it fails the visual match. In 3 + 6 = 9, 3 matches the left group, 6 matches the right group, and counting all items confirms 9 total."
        }
      },
      "precdu": {
        "overall": 86.7,
        "dims": {
          "U": 4.0,
          "D": 3.67,
          "C": 4.0,
          "E": 3.33,
          "R": 3.33,
          "P": 3.33
        },
        "items": {
          "U1": 4,
          "U2": 4,
          "U3": 4,
          "D1": 4,
          "D2": 4,
          "D3": 3,
          "C1": 4,
          "C2": 4,
          "C3": 4,
          "E1": 4,
          "E2": 3,
          "E3": 3,
          "R1": 3,
          "R2": 4,
          "R3": 3,
          "P1": 3,
          "P2": 3,
          "P3": 4
        },
        "auditNote": "Directly distinguishes arithmetic validity (9 − 3 = 6) from visual-semantic validity against the diagram."
      }
    },
    {
      "id": "SM00001",
      "benchmark": "ScratchMath",
      "modality": "Multimodal (Handwritten Scratchpad)",
      "grade": "Elementary · Geometry Word Problem",
      "errorMajor": "Semantic Comprehension",
      "errorMinor": "Comparison Direction Reversed (Larger vs. Smaller Part)",
      "title": "Isosceles Trapezoid Area from Perimeter Sum-Difference",
      "summary": "Student correctly knows the area formula (sum of bases × height ÷ 2), but assigns the smaller half (55) to the sum of bases instead of the larger half (65).",
      "image": "assets/cases/SM00001.png",
      "problem": "An isosceles trapezoid has a perimeter of 120 cm. The sum of its two legs is 10 cm less than the sum of its two parallel bases, and its height is 20 cm. Find the area of the trapezoid (in cm²).",
      "studentAnswer": "550",
      "studentSteps": "Handwritten scratchpad computes 55 × 20 = 1100 and divides by 2 to submit 550, using 55 as the sum of the two bases.",
      "correctAnswer": "650 cm²",
      "fiveField": {
        "answer_status": "usable_error",
        "observed_evidence": "Scratchpad uses base-sum = 55 in 55 × 20 = 1100 → 550, whereas 'sum of legs is 10 cm less than sum of bases' means the bases are the larger quantity (65 cm) and the legs are 55 cm.",
        "first_error": "Reversed which pair is larger in the sum-and-difference split of 120: assigned the smaller value (120 − 10)/2 = 55 to the bases instead of the legs.",
        "correction": "Keep your trapezoid area formula (sum of bases × height) ÷ 2. Since the legs are 10 cm less than the bases, the bases are 10 cm MORE than the legs: sum of bases = (120 + 10) ÷ 2 = 65 cm, giving Area = 65 × 20 ÷ 2 = 650 cm².",
        "student_explanation": {
          "what_went_wrong": "You applied the trapezoid area formula accurately (multiplying base sum by height 20 and dividing by 2). The mix-up happened when splitting the 120 cm perimeter: 'the sum of the two legs is 10 cm less than the sum of the bases' means the bases are the larger part, so 55 cm is actually the sum of the two legs, not the bases.",
          "how_to_solve": "Let Bases + Legs = 120 and Bases − Legs = 10. Adding 10 to equalize the legs up to the bases gives 2 × Bases = 120 + 10 = 130, so Bases = 65 cm (and Legs = 55 cm). Plugging 65 cm into your exact area setup gives 65 × 20 ÷ 2 = 650 cm².",
          "final_answer": "650 cm².",
          "check": "Check both perimeter and difference: if Bases = 55 (your value), then Legs = 120 − 55 = 65, making the legs 10 cm MORE than the bases—violating the prompt. With Bases = 65 and Legs = 55, 65 + 55 = 120 and 65 − 55 = 10 (legs are 10 cm less), satisfying both conditions. Whenever a problem says 'A is less than B', label which one is larger before substituting."
        }
      },
      "precdu": {
        "overall": 91.2,
        "dims": {
          "U": 3.67,
          "D": 4.0,
          "C": 4.0,
          "E": 3.67,
          "R": 3.67,
          "P": 3.33
        },
        "items": {
          "U1": 4,
          "U2": 4,
          "U3": 3,
          "D1": 4,
          "D2": 4,
          "D3": 4,
          "C1": 4,
          "C2": 4,
          "C3": 4,
          "E1": 4,
          "E2": 3,
          "E3": 4,
          "R1": 4,
          "R2": 4,
          "R3": 3,
          "P1": 3,
          "P2": 4,
          "P3": 3
        },
        "auditNote": "Model nails the exact reversal (55 vs. 65) from minimal scratchpad arithmetic 55 × 20 = 1100 and builds a bidirectional check showing why 55 makes legs exceed bases."
      }
    },
    {
      "id": "SV00001",
      "benchmark": "StepVerify",
      "modality": "Text-Only (Stepwise)",
      "grade": "Elementary · Multi-Step Word Problem",
      "errorMajor": "Representation & Modeling",
      "errorMinor": "Unit Role Conflation (Bicycles vs. Tires)",
      "title": "Conflating Number of Bicycles with Number of Tires",
      "summary": "Student multiplies 3 × 4 = 12 tires, applying the 'three times as many tires' factor directly to the count of 4 bicycles instead of first converting 4 bicycles into 8 tires.",
      "image": null,
      "problem": "Ignatius owns 4 bicycles. A friend of his owns different types of cycles, which have three times as many tires as Ignatius's bicycles. If the friend owns 1 unicycle and 1 tricycle, and the rest are bicycles, how many bicycles does the friend own?",
      "studentAnswer": "4 bicycles",
      "studentSteps": "Step 1: Since Ignatius owns 4 bicycles and his friend has three times as many tires, his friend has 3 × 4 = 12 bicycle tires.\nStep 2: Subtracting 1 unicycle (1 tire) and 1 tricycle (3 tires) leaves 12 − 4 = 8 tires → 4 bicycles.",
      "correctAnswer": "10 bicycles",
      "fiveField": {
        "answer_status": "usable_error",
        "observed_evidence": "Step 1 writes '3 × 4 = 12 bicycle tires', multiplying the 3× tire ratio by 4 bicycles without converting bicycles to tires (2 tires per bicycle).",
        "first_error": "Step 1 conflated the unit 'bicycles' (4) with 'tires' (4 × 2 = 8) before tripling.",
        "correction": "First compute Ignatius's total tires: 4 bicycles × 2 tires/bicycle = 8 tires. Triple that to get the friend's total tires: 3 × 8 = 24 tires. Then keep your exact Step 2 strategy: subtract 1 (unicycle) + 3 (tricycle) = 4 tires, leaving 20 tires ÷ 2 = 10 bicycles.",
        "student_explanation": {
          "what_went_wrong": "Your Step 2 logic—subtracting the unicycle (1 tire) and tricycle (3 tires) and dividing the remaining tires by 2—is completely sound. The mistake happens in Step 1: 4 is the number of Ignatius's bicycles, not his tires. Multiplying 3 × 4 = 12 treats each bicycle as having only 1 tire, cutting the friend's total tires in half.",
          "how_to_solve": "Convert Ignatius's 4 bicycles into tires first: 4 × 2 = 8 tires. Now triple the tires: 3 × 8 = 24 tires for the friend. Reuse your exact Step 2: 24 − 1 − 3 = 20 tires left for bicycles, and 20 ÷ 2 = 10 bicycles.",
          "final_answer": "10 bicycles.",
          "check": "Test the ratio of friend's tires to Ignatius's tires (8 tires): your answer of 4 bicycles gives 4×2 + 1 + 3 = 12 tires, which is only 12 ÷ 8 = 1.5× (not 3×). With 10 bicycles, total tires = 10×2 + 1 + 3 = 24 tires, and 24 ÷ 8 = 3×, matching the problem exactly. Before multiplying by a ratio, always confirm both sides are in the same unit."
        }
      },
      "precdu": {
        "overall": 94.6,
        "dims": {
          "U": 4.0,
          "D": 4.0,
          "C": 4.0,
          "E": 4.0,
          "R": 3.67,
          "P": 3.67
        },
        "items": {
          "U1": 4,
          "U2": 4,
          "U3": 4,
          "D1": 4,
          "D2": 4,
          "D3": 4,
          "C1": 4,
          "C2": 4,
          "C3": 4,
          "E1": 4,
          "E2": 4,
          "E3": 4,
          "R1": 4,
          "R2": 4,
          "R3": 3,
          "P1": 4,
          "P2": 4,
          "P3": 3
        },
        "auditNote": "Cleanly preserves Step 2 while exposing the 1.5× vs. 3× discrepancy under the exact same tire-ratio check."
      }
    },
    {
      "id": "SV00002",
      "benchmark": "StepVerify",
      "modality": "Text-Only (Stepwise)",
      "grade": "Elementary · Ratio & Proportion",
      "errorMajor": "Representation & Modeling",
      "errorMinor": "Part-to-Total Ratio Confusion",
      "title": "Dividing One Part (45 Red Candles) by Total Parts (5 + 3)",
      "summary": "Student divides 45 red candles by 5 + 3 = 8 total parts instead of the 5 red parts, treating a single part quantity as the combined total.",
      "image": null,
      "problem": "On her birthday, Avianna bought red candles and blue candles in the ratio of 5:3. If Avianna had 45 red candles, how many blue candles did she buy?",
      "studentAnswer": "16.875 (or ~17) blue candles",
      "studentSteps": "Step 1: Total ratio parts = 5 + 3 = 8.\nStep 2: Number of groups = 45 ÷ 8 = 5.625.\nStep 3: Blue candles = 5.625 × 3 = 16.875.",
      "correctAnswer": "27 blue candles",
      "fiveField": {
        "answer_status": "usable_error",
        "observed_evidence": "Step 2 computes 45 ÷ (5 + 3) = 5.625 groups, dividing the red candle count (5 parts) by the total parts (8).",
        "first_error": "Step 2 matched 45 red candles to total parts (5 + 3 = 8) instead of matching it to red's own share (5 parts).",
        "correction": "Match 45 directly to the 5 red parts to find one part: 45 ÷ 5 = 9 candles per part. Keep your Step 3 multiplication by 3 blue parts: 9 × 3 = 27 blue candles.",
        "student_explanation": {
          "what_went_wrong": "You had the right unit-rate idea—finding the size of one ratio part and multiplying by 3 for blue candles. However, 45 is the count of red candles only (5 parts), not the total of red and blue combined (8 parts). Dividing 45 by 8 treats 45 as the grand total, shrinking each part from 9 down to 5.625.",
          "how_to_solve": "Since red corresponds to 5 parts and there are 45 red candles, each part holds 45 ÷ 5 = 9 candles. Now apply your exact Step 3: 3 blue parts × 9 candles/part = 27 blue candles.",
          "final_answer": "27 blue candles.",
          "check": "Check the red-to-blue ratio against 5:3: with your 16.875 blue candles, 45 : 16.875 simplifies to 8 : 3 (not 5 : 3), and fractional candles also signal a mismatch. With 27 blue candles, 45 : 27 = (45÷9) : (27÷9) = 5 : 3, matching the ratio exactly. Always match the given number to its own label (part vs. total) before dividing."
        }
      },
      "precdu": {
        "overall": 93.8,
        "dims": {
          "U": 4.0,
          "D": 4.0,
          "C": 4.0,
          "E": 3.67,
          "R": 3.67,
          "P": 3.67
        },
        "items": {
          "U1": 4,
          "U2": 4,
          "U3": 4,
          "D1": 4,
          "D2": 4,
          "D3": 4,
          "C1": 4,
          "C2": 4,
          "C3": 4,
          "E1": 4,
          "E2": 3,
          "E3": 4,
          "R1": 4,
          "R2": 4,
          "R3": 3,
          "P1": 4,
          "P2": 4,
          "P3": 3
        },
        "auditNote": "Directly contrasts 45:16.875 = 8:3 against 45:27 = 5:3, revealing both the part-vs-total cause and an instant sanity check."
      }
    },
    {
      "id": "TB_CALC",
      "benchmark": "TutorBench",
      "modality": "Multimodal (College Calculus)",
      "grade": "College · Numerical Integration",
      "errorMajor": "Knowledge & Formula",
      "errorMinor": "Trapezoidal Rule Confused with Left Riemann Sum",
      "title": "Trapezoidal Approximation Written as a Left Riemann Sum",
      "summary": "Student writes Σ(t_{i+1} − t_i) E(t_i) under the label 'Trapezoidal sum', omitting the endpoint averaging factor (E(t_i) + E(t_{i+1})) / 2.",
      "image": "assets/cases/TB_CALC.png",
      "problem": "What did you think of the result obtained by the student in the attached image? (Estimating the average value (1/8) ∫₀⁸ E(t) dt via a trapezoidal sum with 4 subintervals.)",
      "studentAnswer": "Computed using Σ (t_{i+1} − t_i) E(t_i) instead of trapezoidal averages.",
      "studentSteps": "1. Correctly identified subinterval widths Δt = 2, 3, 2, 1 and outer factor 1/8.\n2. Wrote 'Trapezoidal sum = Σ (t_{i+1} − t_i) E(t_i)', evaluating only left-endpoint heights.",
      "correctAnswer": "(1/8) · [(2/2)(0+4) + (3/2)(4+13) + (2/2)(13+21) + (1/2)(21+23)] = 85.5 / 8 = 10.6875",
      "fiveField": {
        "answer_status": "usable_error",
        "observed_evidence": "Attached work correctly partitions [0, 8] into widths 2, 3, 2, 1 and multiplies by 1/8, but writes the 'trapezoidal sum' formula using only E(t_i) instead of (E(t_i) + E(t_{i+1})) / 2.",
        "first_error": "Formula substitution error: used the left Riemann rectangle formula Δt · E(t_i) in place of the trapezoidal area formula (Δt / 2)(E(t_i) + E(t_{i+1})).",
        "correction": "Keep your exact subinterval widths (2, 3, 2, 1) and average-value factor 1/8. Replace each single height E(t_i) with the average of the two endpoint heights (E(t_i) + E(t_{i+1})) / 2, yielding 85.5 / 8 = 10.6875.",
        "student_explanation": {
          "what_went_wrong": "You set up the subinterval widths (2, 3, 2, 1) and the 1/8 average-value factor accurately. However, the formula you wrote—Δt · E(t_i)—computes left-endpoint rectangles, not trapezoids. Because E(t) is increasing here, using only the left endpoint systematically underestimates every subinterval.",
          "how_to_solve": "Keep your four subinterval widths and outer 1/8 factor. For each trapezoid, average its left and right heights: (2/2)(0+4) + (3/2)(4+13) + (2/2)(13+21) + (1/2)(21+23) = 4 + 25.5 + 34 + 22 = 85.5. Dividing by 8 gives 85.5 / 8 = 10.6875.",
          "final_answer": "10.6875 (85.5 / 8).",
          "check": "Inspect the first subinterval [0, 2] where E(0)=0 and E(2)=4: your formula contributes 2 × 0 = 0 (a flat rectangle of height 0, ignoring E(2)=4 completely), whereas a trapezoid connects (0,0) to (2,4) with area (2/2)(0+4) = 4. Always confirm both endpoints of every subinterval appear inside a trapezoidal sum—and verify the last endpoint E(8)=23 is actually used."
        }
      },
      "precdu": {
        "overall": 93.3,
        "dims": {
          "U": 4.0,
          "D": 4.0,
          "C": 4.0,
          "E": 4.0,
          "R": 3.67,
          "P": 3.33
        },
        "items": {
          "U1": 4,
          "U2": 4,
          "U3": 4,
          "D1": 4,
          "D2": 4,
          "D3": 4,
          "C1": 4,
          "C2": 4,
          "C3": 4,
          "E1": 4,
          "E2": 4,
          "E3": 4,
          "R1": 4,
          "R2": 4,
          "R3": 3,
          "P1": 4,
          "P2": 3,
          "P3": 3
        },
        "auditNote": "Uses the concrete [0, 2] subinterval (0 vs. 4) and unused endpoint E(8)=23 to make the Left-Riemann vs. Trapezoid distinction immediately self-verifiable."
      }
    }
  ]
};
