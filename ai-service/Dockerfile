# AI Service FastAPI cho Docker Compose (W7). Dùng Python 3.12 theo runbook.
FROM python:3.12-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
WORKDIR /app
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY main.py risk.py ./
COPY artifacts ./artifacts
RUN useradd --system --no-create-home rms
USER rms
EXPOSE 8001
# Chỉ nghe loopback: backend gọi qua http://127.0.0.1:8001 trong cùng network namespace.
CMD ["uvicorn", "main:app", "--host", "127.0.0.1", "--port", "8001"]
