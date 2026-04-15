# 1. Use an official Python runtime as a parent image
# We use 3.12-slim to keep the image small and stable
FROM python:3.12-slim

# 2. Set the working directory inside the container
WORKDIR /app

# 3. Copy the requirements file first to leverage Docker cache
# This makes subsequent builds much faster!
COPY requirements.txt .

# 4. Install any needed packages specified in requirements.txt
# --no-cache-dir keeps the image lean
RUN pip install --no-cache-dir -r requirements.txt

# 5. Copy the rest of your backend code into the container
COPY . .

# 6. Hugging Face Spaces expects the container to run on port 7860
ENV PORT=7860
EXPOSE 7860

# 7. Start the FastAPI server
# We bind to 0.0.0.0 and port 7860 so Hugging Face can see the app
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "7860"]