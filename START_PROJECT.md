# 🚀 GUIDE DE DÉMARRAGE - AURA CRYPTOSHIELD ADVISOR

## 📋 Prérequis

- ✅ XAMPP installé (MySQL)
- ✅ Node.js installé
- ✅ Base de données `aura_db` créée

---

## 🎯 DÉMARRAGE EN 3 ÉTAPES

### ÉTAPE 1: Démarrer MySQL
```
1. Ouvrir XAMPP Control Panel
2. Cliquer sur "Start" pour MySQL
3. Vérifier que le port 3306 est actif (voyant vert)
```

### ÉTAPE 2: Démarrer le Backend
```powershell
# Terminal 1
cd backend
node server.js
```

**Résultat attendu:**
```
🔥 AURA Backend Server démarré!
📡 Port: 5003
🗄️  MySQL: Connecté à aura_db
```

### ÉTAPE 3: Démarrer le Frontend
```powershell
# Terminal 2 (nouveau terminal)
cd frontend
npm start
```

**Résultat attendu:**
```
Compiled successfully!
Local: http://localhost:3003
```

---

## 🌐 ACCÉDER À L'APPLICATION

**URL:** http://localhost:3003

**Identifiants de connexion:**
- 📧 **Email:** `bennour.asma@esprit.tn`
- 🔑 **Password:** `user123`

---

## ✅ VÉRIFICATION RAPIDE

### 1. Vérifier MySQL (Port 3306)
```powershell
Test-NetConnection -ComputerName localhost -Port 3306
```
✅ **Attendu:** `TcpTestSucceeded : True`

### 2. Vérifier Backend (Port 5003)
```powershell
Test-NetConnection -ComputerName localhost -Port 5003
```
✅ **Attendu:** `TcpTestSucceeded : True`

### 3. Vérifier Frontend (Port 3003)
```powershell
Test-NetConnection -ComputerName localhost -Port 3003
```
✅ **Attendu:** `TcpTestSucceeded : True`

### 4. Vérifier l'email de john_doe
```powershell
node fix-john-email.js
```
✅ **Attendu:** `Email: bennour.asma@esprit.tn`

---

## 🔧 RÉSOLUTION DE PROBLÈMES

### ❌ Problème: Email affiche "john@example.com"

**Cause:** Cache du navigateur

**Solution rapide:**
1. Ouvrir la console (F12)
2. Taper: `localStorage.clear(); location.reload();`
3. Se reconnecter

### ❌ Problème: Backend ne démarre pas

**Vérifier:**
```powershell
cd backend
npm install
node server.js
```

### ❌ Problème: Frontend ne démarre pas

**Vérifier:**
```powershell
cd frontend
npm install
npm start
```

### ❌ Problème: MySQL ne se connecte pas

**Vérifier:**
1. XAMPP MySQL est démarré
2. Base de données `aura_db` existe
3. Utilisateur: `root`, pas de mot de passe

---

## 🎨 FONCTIONNALITÉS DISPONIBLES

Une fois connecté, vous avez accès à:

### 💰 Wallet
- Visualiser vos cryptos (BTC, ETH, USDT)
- Voir les prix en temps réel
- Historique des transactions

### 📊 Binance Dashboard
- Prix en temps réel de 100+ cryptos
- Graphiques interactifs
- Données de market cap et volume

### 🔔 Alertes de Prix
- Configurer des alertes personnalisées
- Notifications email
- Suivi BTC, ETH, SOL, etc.

### 💬 Chatbot IA
- Assistant virtuel intelligent
- Conseils crypto
- Réponses en temps réel

---

## 📝 COMMANDES UTILES

### Vérifier la base de données
```powershell
echo "SELECT username, email FROM users WHERE username = 'john_doe';" | C:\xampp\mysql\bin\mysql.exe -u root aura_db
```

### Nettoyer le cache de session
```powershell
Get-Content database\clean_john_session.sql | C:\xampp\mysql\bin\mysql.exe -u root aura_db
```

### Tester les APIs
```powershell
node test-apis.js
```

---

## 🆘 AIDE SUPPLÉMENTAIRE

**Guides disponibles:**
- `QUICK_START_UPDATED.md` - Guide de démarrage rapide
- `FIX_JOHN_EMAIL_CACHE.md` - Résoudre problème d'email
- `EMAIL_2FA_QUICK_START.md` - Configuration 2FA
- `API_GUIDE.md` - Documentation API

**Scripts utiles:**
- `fix-john-email.js` - Vérifier/corriger email
- `test-login-simple.js` - Tester la connexion
- `test-apis.js` - Tester les APIs

---

## 🎯 CHECKLIST DE DÉMARRAGE

- [ ] MySQL démarré (XAMPP)
- [ ] Backend démarré (port 5003)
- [ ] Frontend démarré (port 3003)
- [ ] Navigateur ouvert sur http://localhost:3003
- [ ] Connexion avec bennour.asma@esprit.tn
- [ ] Cache navigateur nettoyé (si besoin)

---

## 💡 CONSEIL IMPORTANT

**Si l'email affiche "john@example.com" au lieu de "bennour.asma@esprit.tn":**

C'est juste le **cache du navigateur**! La base de données est correcte.

**Solution:** `localStorage.clear()` dans la console puis rechargez la page.

---

**Bon développement! 🚀**
