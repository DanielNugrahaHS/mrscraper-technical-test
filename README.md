## Deployment Steps

### 1. Namespace

Buat dua namespace terpisah:

```bash
kubectl create namespace logging
kubectl create namespace monitoring
```

---

### 2. Deploy Loki dan Promtail

Deploy Loki dan Promtail di namespace `logging`:

```bash
kubectl apply -f loki-stack.yaml -n logging
```

### 3. Deploy Grafana

Deploy Grafana di namespace `monitoring`:

```bash
kubectl apply -f grafana.yaml -n monitoring
```

Pastikan pod Grafana berjalan:
```bash
kubectl get pods -n monitoring
```

---

### 4. Konfigurasi Data Source Grafana

Masuk ke UI Grafana (`http://localhost:3000`)  
Default credentials:
![alt text](image.png)
```
username: admin
password: password
```

Klik **Save & Test**

---
