## Application Build and Push to ECR

### 1. Create app and Dockerfile

Jalankan npm install dan build app

```bash
npm install
docker build -t dnhs/app-test:latest
docker login
docker push 
```
URL Image: https://hub.docker.com/repository/docker/dnhs/app-test/tags
---

## Deployment Steps

### 1. Create Namespace dan apply manifest untuk app

Buat dua namespace terpisah:

```bash
kubectl create namespace logging
kubectl create namespace monitoring
kubectl create namespace app
```

Jalankan kubectl apply untuk manifest deployment dan service

```bash
kubectl -n app apply -f deployment.yaml 
kubectl -n app apply -f service.yaml 
```
![alt text](image-1.png)
![alt text](image-3.png)
---

### 2. Deploy metrics server dan HPA

Deploy metrics server di namespace `kube-system`:

```bash
kubectl apply -f https://github.com/kubernetes-sigs/metrics-server/releases/latest/download/components.yaml
```

Deploy metrics server di namespace `kube-system`:

```bash
kubectl apply -f hpa.yaml
```
![alt text](image-2.png)
---

### 3. Deploy KEDA untuk autoscaller berdasarkan total req masuk

Deploy KEDA:

```bash
kubectl apply -f https://github.com/kedacore/keda/releases/latest/download/keda-2.18.0.yaml```
```
![alt text](image-4.png)
set Threshold KEDA:

```bash
kubectl apply -f keda.yaml
```

---

### 4. Deploy Loki dan Promtail

Deploy Loki dan Promtail di namespace `logging`:

```bash
curl https://raw.githubusercontent.com/helm/helm/master/scripts/get-helm-3 | bash
helm repo add grafana https://grafana.github.io/helm-charts
helm install loki grafana/loki-stack -n logging
```
![alt text](image-6.png)
### 5. Deploy Grafana

Deploy Grafana di namespace `monitoring`:

```bash
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update
helm install prometheus prometheus-community/kube-prometheus-stack -n monitoring
```

Pastikan pod Grafana berjalan dan set alert:
```bash
kubectl get pods -n monitoring
kubectl apply -f rule.yaml
```
![alt text](image-5.png)
---

### 6. Konfigurasi Data Source Grafana

Masuk ke UI Grafana (`http://localhost:3000`)  
Default credentials:
![alt text](image.png)
```
username: admin
password: password
```

---
