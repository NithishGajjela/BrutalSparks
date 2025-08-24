# 🚨 MetaMask Circuit Breaker Troubleshooting Guide

## 🎯 **Quick Fix (Most Common Solution)**

If you're seeing the **"circuit breaker is open"** error, follow these steps in order:

### **Step 1: Try Force Reset**
1. Click the **"Force Reset"** button in the error message
2. Wait for the reset to complete (30-60 seconds)
3. Try connecting again

### **Step 2: Try Nuclear Reset**  
If Force Reset doesn't work:
1. Click the **"🚀 Nuclear Reset"** button
2. Wait for the complete reset process (60-90 seconds)
3. Try connecting again

### **Step 3: Emergency Reset**
If all else fails:
1. Click the **"🚨 EMERGENCY RESET"** button
2. Follow the instructions in the popup
3. The page will reload automatically
4. Click "Connect Wallet" after reload

## 🔍 **What is the Circuit Breaker Error?**

The "circuit breaker is open" error occurs when MetaMask detects network connectivity issues and temporarily blocks requests to prevent further problems. This is MetaMask's safety mechanism.

**Common Causes:**
- MetaMask has cached bad network state
- Network switching issues
- Stale connection data
- Browser cache conflicts

## 🛠️ **Advanced Troubleshooting**

### **Method 1: Manual MetaMask Reset**
1. Open MetaMask extension
2. Click the account icon (top right)
3. Go to Settings → Advanced
4. Click "Reset Account" (this clears transaction history)
5. Refresh the page and reconnect

### **Method 2: Network Reset**
1. In MetaMask, switch to Ethereum Mainnet
2. Wait 10 seconds
3. Switch back to Hardhat Local (Chain ID: 1337)
4. Refresh the page

### **Method 3: Complete Browser Reset**
1. Close all browser tabs
2. Clear browser data:
   - History
   - Cookies
   - Cached images and files
   - Site data
3. Restart browser
4. Navigate back to the application
5. Reconnect MetaMask

### **Method 4: MetaMask Reinstall**
If nothing else works:
1. Export your MetaMask seed phrase (IMPORTANT!)
2. Uninstall MetaMask extension
3. Restart browser
4. Reinstall MetaMask from official source
5. Import your wallet using seed phrase
6. Add Hardhat network manually:
   - Network Name: Hardhat Local
   - RPC URL: http://127.0.0.1:8545
   - Chain ID: 1337
   - Currency Symbol: ETH

## 🔧 **Developer Solutions**

### **Check Hardhat Node Status**
```bash
# In terminal, check if Hardhat node is running
curl -X POST -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}' \
  http://127.0.0.1:8545
```

### **Restart Hardhat Node**
```bash
# Kill existing node
npx hardhat clean

# Restart node
npx hardhat node

# In another terminal, redeploy contracts
npx hardhat run scripts/deploy.js --network localhost
```

### **Check Network Configuration**
Ensure your Hardhat network is configured correctly:
- **Chain ID**: 1337 (not 31337)
- **RPC URL**: http://127.0.0.1:8545
- **Currency**: ETH

## 📱 **Application-Specific Solutions**

### **Built-in Reset Functions**
The application provides several reset functions:

1. **🔄 Retry Connection** - Simple reconnection attempt
2. **🔄 Reset MetaMask** - Standard MetaMask reset
3. **🔴 Force Reset** - Aggressive MetaMask state reset
4. **🟡 Clear Cache** - Browser storage clearing
5. **🚀 Nuclear Reset** - Complete application state reset
6. **🚨 Emergency Reset** - Ultimate fallback with page reload

### **Network Status Indicators**
- **🟢 Hardhat Connected** - Everything working
- **🔴 Wrong Network** - Switch to Hardhat Local
- **🟡 Not Connected** - Connect MetaMask
- **🔄 Connecting...** - Connection in progress
- **❌ Error** - Circuit breaker or other error

## 🎯 **Prevention Tips**

### **Best Practices**
1. Always use the same browser for development
2. Don't switch networks frequently
3. Keep MetaMask updated
4. Use consistent RPC URLs
5. Avoid clearing browser data unnecessarily

### **Stable Development Setup**
1. Start Hardhat node first
2. Deploy contracts
3. Then start the application
4. Connect MetaMask last

## 📞 **Still Having Issues?**

### **Check These First:**
- [ ] Hardhat node is running on port 8545
- [ ] Contract is deployed successfully
- [ ] MetaMask is connected to Hardhat Local (Chain ID: 1337)
- [ ] No other applications using port 8545
- [ ] Browser allows localhost connections

### **Error Patterns:**
- **"circuit breaker is open"** → Use reset functions
- **"missing revert data"** → Contract/network issue
- **"wrong network"** → Switch to Hardhat Local
- **"user rejected"** → Approve MetaMask prompts

### **Last Resort:**
If absolutely nothing works:
1. Use a different browser
2. Try incognito/private mode
3. Use a different computer
4. Check firewall/antivirus settings

## 🎉 **Success Indicators**

You'll know it's working when you see:
- ✅ **"Successfully connected to AI Data Marketplace contract!"**
- 🟢 **"Hardhat Connected"** status
- Your wallet address displayed in the header
- No error messages in the console

---

**Remember: The circuit breaker error is almost always a MetaMask connectivity issue, not a problem with the application or smart contracts. The built-in reset functions should resolve 99% of cases.**


