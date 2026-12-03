from fastapi import FastAPI

app=FastAPI()

@app.get("/")
def welcome():
    return {"message": "Welcome"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}