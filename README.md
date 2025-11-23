# Co-Decisioning Letter Generation using AI.

Human-AI Co-Decisioning for Mortgage Underwriting is a modular, microservices-based platform that streamlines, explains, and enhances mortgage decisions by integrating AI-generated letters, regulatory rule enforcement, and underwriter feedback.

## Project Overview

**Human-AI Co-Decisioning for Mortgage Underwriting** is a modular, microservices-based platform designed to streamline, explain, and improve loan approval decisions through a hybrid **AI + Human** approach.

The system intelligently combines:

-  **Rule-Based Automation** — built on business logic and regulatory rules  
-  **Machine Learning Predictions** — enhanced with SHAP-based explainability  
-  **Fairness & Bias Auditing** — to ensure compliance and ethical transparency  
-  **Manual Underwriter Overrides** — empowering human experts to review and adjust AI outcomes  
-  **LLM-Based Co-Decision Letters** - generates personalized letters to borrowers explaining decisions using AI models like GPT

## Problem It Solves
Mortgage platforms today struggle with:
-	**Hard-coded rule engines** — not adaptive or personalized
-  **Opaque ML models** — black-box decisions with no justification
-  **Compliance pressure** — from regulators like CFPB, ECOA, and GDPR
-  **Limited borrower communication** — missing actionable, transparent explanations

This PoC solves these by:
-  Generating **personalized explanation letters** for borrowers
-  Providing **transparent decision** insights
-  Allowing **underwriter overrides** with full audit trails
-  Supporting **human-AI feedback loops** to retrain models and improve quality

## System Design
The design includes services for rule evaluation, ML prediction, explanation generation via LLM, fairness audits, and underwriter control via a React UI.
![System Design](docs/system_design.png)

## How to Run (Docker Compose)
docker-compose up --build

### UI Access
Run the UI on [http://localhost:3000](http://localhost:3000).  
Login as either a **borrower** or **underwriter** to explore respective dashboards and actions.
The web-based React dashboard enables two roles:

Underwriters
-  View borrower applications
-  Review ML + rules-based explanations
-  Generate AI-based explanation letters
-  Override decisions and submit updated justification

Borrowers
-  View their loan status and AI-generated letter
-  Receive transparent explanations aligned with fair lending principles

## Services Overview
| **Service**          | **Port** | **Swagger URL**                    |
|-----------------------|----------|------------------------------------|
| Borrowers Helper      | 8001     | [http://localhost:8001/docs](http://localhost:8001/docs) |
| Decision Coordinator  | 8002     | [http://localhost:8002/docs](http://localhost:8002/docs) |
| Rule Engine           | 8003     | [http://localhost:8003/docs](http://localhost:8003/docs) |
| ML Decision           | 8004     | [http://localhost:8004/docs](http://localhost:8004/docs) |
| Fairness Auditor      | 8005     | [http://localhost:8005/docs](http://localhost:8005/docs) |
| Underwriter Helper    | 8006     | [http://localhost:8006/docs](http://localhost:8006/docs) |

## API Testing with Postman

**Download Postman Collection:**  
[co-decision-letter-gen.postman_collection.json](co-decision-letter-gen.postman_collection.json)

### How to Use Postman collection

1. **Import** the collection into Postman.  
2. You can use the default borrower and underwriter set up during startup, or create new ones using the APIs:  
   - `create-borrower`  
   - `create-underwriter`  
3. Use the `send-application` API to verify borrower eligibility against the Rule Engine and ML Engine.  
   - Input the borrower’s **email** in the request body.  
4. Use the `explain-application-service` API to view decision explanations (for both approved and rejected applications).  
5. As an **underwriter**, update an application’s decision using the `update-decision` API.  
   - This will also create a new **training record**, which is used later for ML re-training.  
6. Trigger model retraining manually using the `request-ml-training` API.  
   - Only **underwriters** are authorized to execute this; include the **underwriter ID** in the request header.  
7. To generate the decision letter, use `generate-decision-letter` API and to update the letter use the `update-decision-letter`
7. To re-test the workflow, delete existing borrower applications using the `delete-user-applications` API.

---

## ML Model Management

- **Old trained models** are backed up to: `trained_model_history/`  
- **New trained model** replaces: `ml_model.pkl`  
- **Retraining** is triggered manually through the `request-ml-training` API  

> Tip: Ensure the training data directory is mounted as a persistent volume if using Docker, so retrained models are not lost after container restarts.

---

## Data Set
The dataset used for testing and evaluation is included in the /dataset folder.
It contains synthetic mortgage applicant records for rule evaluation, machine learning prediction and users data.
Note: This dataset is fully synthetic and does not contain any real user information. It is intended solely for research and demonstration purposes.

## 📜 License

This project is intended for **research and educational purposes only**.  
Please consult with your **legal or compliance team** before deploying in any production environment.
