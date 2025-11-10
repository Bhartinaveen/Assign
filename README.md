
# SHL Assessment Recommender - Submission Package

This package contains a TF-IDF based recommendation API (FastAPI) and supporting files for submission.

## Structure
- backend/api_final.py : FastAPI application implementing /health and /recommend endpoints.
- backend/catalog_from_train_urls.csv : Catalog with required fields.
- requirements.txt : Python dependencies.
- outputs/final_submission.csv : CSV predictions for the Test-Set in required format.

## How to run locally
1. Create a virtual environment and install dependencies:
   ```bash
   python -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   ```
2. Run the API:
   ```bash
   uvicorn backend.api_final:app --host 0.0.0.0 --port 8080
   ```
3. Health check: GET http://localhost:8080/health
4. Recommend: POST http://localhost:8080/recommend with JSON body:
   ```json
   { "query": "Hiring for Java developer", "top_k": 6, "mode": "balanced" }
   ```

## Notes
- This implementation uses TF-IDF vectors built from the catalog name+description fields.
- The `test_type`, `duration`, `adaptive_support`, and `remote_support` fields are inferred or defaulted when not present.
