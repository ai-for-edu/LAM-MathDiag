# LAM-MathDiag: A Large Multimodal Model for Evidence-Grounded Error Diagnosis in Math Education

<p align="center">
  <a href="https://ai-for-edu.github.io/LAM-MathDiag/"><img src="https://img.shields.io/badge/Project-Homepage-1829B5?style=for-the-badge" alt="Project Page"/></a>
  <a href="./LAM-MathDiag_Technical_Report.pdf"><img src="https://img.shields.io/badge/Technical_Report-PDF-B31B1B?style=for-the-badge" alt="Technical Report PDF"/></a>
  <a href="https://huggingface.co/easylearning/LAM-MathDiag"><img src="https://img.shields.io/badge/HuggingFace-Weights-FFD21E?style=for-the-badge&logo=huggingface&logoColor=black" alt="Model Weights"/></a>
  <a href="https://huggingface.co/spaces/easylearning/LAM-MathDiag-Demo"><img src="https://img.shields.io/badge/Live_Demo-Playground-0F766E?style=for-the-badge&logo=huggingface&logoColor=white" alt="Live Demo"/></a>
</p>

**Authors:** Hao Wu, Zhenhong Zhou, Zherui Li, Tianlong Xu, Jing Liang, Xing Fan, Qingsong Wen<sup>†</sup>  
**Affiliation:** Squirrel Ai Learning

---

## Overview

**LAM-MathDiag** is a 27B multimodal reasoning model built on `Qwen3.8-27B` for **evidence-grounded mathematical error diagnosis**. Given a problem figure and authentic student work (including messy handwritten scratchpads), LAM-MathDiag verifies the final verdict, quotes observable student evidence, pinpoints the earliest root-cause misconception, provides a grounded correction, and delivers revision-oriented learner feedback aligned with the **PRECDU** six-dimension pedagogical rubric.

### Key Highlights
- **#1 Overall under GLM-5.3-Flash Judge** across a 6-benchmark, 8,718-problem evaluation suite (`77.9` Overall Average), and **#1 on DrawEduMath (`+8.9` pts)** and **MathTrace (`85.0`)**.
- **#1 on DrawEduMath (`+7.4` pts)** and **MathTrace (`77.2`)** under DeepSeek-V4.1-Flash Judge.
- **97.6% joint human approval** and **100.0% inter-judge agreement** across 1,230 audited pairs (`2,460` human-judge reviews).
- **Three-stage evidence-grounded training pipeline**: Evidence-First LoRA SFT → Stage 2 HG-PRECDU-GRPO → Stage 3 Harness-Guided Data RSI.

---

## Resources

- **Project Homepage:** [https://ai-for-edu.github.io/LAM-MathDiag/](https://ai-for-edu.github.io/LAM-MathDiag/)
- **Technical Report (PDF):** [`LAM-MathDiag_Technical_Report.pdf`](./LAM-MathDiag_Technical_Report.pdf)
- **Merged BF16 Weights:** [https://huggingface.co/easylearning/LAM-MathDiag](https://huggingface.co/easylearning/LAM-MathDiag)
- **Live Interactive Demo:** [https://huggingface.co/spaces/easylearning/LAM-MathDiag-Demo](https://huggingface.co/spaces/easylearning/LAM-MathDiag-Demo)

---

## Citation

```bibtex
@article{wu2026lammathdiag,
  title   = {LAM-MathDiag: A Large Multimodal Model for Evidence-Grounded Error Diagnosis in Math Education},
  author  = {Wu, Hao and Zhou, Zhenhong and Li, Zherui and Xu, Tianlong and Liang, Jing and Fan, Xing and Wen, Qingsong},
  journal = {Squirrel Ai Learning Technical Report},
  year    = {2026}
}
```
