import React, { useState, useEffect } from 'react';

// Iconos SVG inline (reemplazo de lucide-react)
const Wallet = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
    <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
  </svg>
);

const Send = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </svg>
);

const RefreshCw = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M8 16H3v5" />
  </svg>
);

const Eye = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOff = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
    <line x1="2" x2="22" y1="2" y2="22" />
  </svg>
);

const Copy = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
);

const Check = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const AlertCircle = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" x2="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </svg>
);

const Link = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

const X = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const ExternalLink = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </svg>
);

const CryptoWallet = () => {
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState('0');
  const [privateKey, setPrivateKey] = useState('');
  const [showPrivateKey, setShowPrivateKey] = useState(false);
  const [network, setNetwork] = useState('sepolia');
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [web3, setWeb3] = useState(null);
  const [gasPrice, setGasPrice] = useState('0');
  const [walletType, setWalletType] = useState(null);
  const [chainId, setChainId] = useState(null);
  const [isMetaMaskInstalled, setIsMetaMaskInstalled] = useState(false);

  const networks = {
    mainnet: {
      name: 'Ethereum Mainnet',
      rpc: 'https://eth.llamarpc.com',
      chainId: 1,
      explorer: 'https://etherscan.io',
    },
    sepolia: {
      name: 'Sepolia Testnet',
      rpc: 'https://rpc.sepolia.org',
      chainId: 11155111,
      explorer: 'https://sepolia.etherscan.io',
    },
    polygon: {
      name: 'Polygon',
      rpc: 'https://polygon-rpc.com',
      chainId: 137,
      explorer: 'https://polygonscan.com',
    },
    bsc: {
      name: 'BSC',
      rpc: 'https://bsc-dataseed.binance.org',
      chainId: 56,
      explorer: 'https://bscscan.com',
    },
  };

  useEffect(() => {
    checkMetaMask();
    loadWeb3();
  }, []);

  useEffect(() => {
    if (walletType === 'manual') {
      loadWeb3();
    }
  }, [network, walletType]);

  useEffect(() => {
    if (walletType === 'metamask' && window.ethereum) {
      const handleAccChange = (accounts) => {
        if (accounts.length === 0) {
          disconnectWallet();
        } else {
          setAccount(accounts[0]);
          updateBalanceMetaMask(accounts[0]);
        }
      };

      const handleChainChange = () => {
        window.location.reload();
      };

      window.ethereum.on('accountsChanged', handleAccChange);
      window.ethereum.on('chainChanged', handleChainChange);

      return () => {
        if (window.ethereum.removeListener) {
          window.ethereum.removeListener('accountsChanged', handleAccChange);
          window.ethereum.removeListener('chainChanged', handleChainChange);
        }
      };
    }
  }, [walletType]);

  const checkMetaMask = () => {
    setIsMetaMaskInstalled(typeof window.ethereum !== 'undefined');
  };

  const connectMetaMask = async () => {
    if (!window.ethereum) {
      setError('MetaMask no está instalado. Descárgalo desde metamask.io');
      return;
    }

    try {
      setLoading(true);
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      const chainIdHex = await window.ethereum.request({
        method: 'eth_chainId',
      });

      setAccount(accounts[0]);
      setChainId(parseInt(chainIdHex, 16));
      setWalletType('metamask');

      await loadWeb3Library();
      const web3Instance = new window.Web3(window.ethereum);
      setWeb3(web3Instance);

      await updateBalanceMetaMask(accounts[0]);
      await updateGasPriceMetaMask(web3Instance);
      setSuccess('✓ Conectado a MetaMask exitosamente');
      setError('');
    } catch (err) {
      setError('Error conectando MetaMask: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadWeb3Library = () => {
    return new Promise((resolve, reject) => {
      if (typeof window.Web3 !== 'undefined') {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src =
        'https://cdnjs.cloudflare.com/ajax/libs/web3/1.7.0/web3.min.js';
      script.async = true;
      script.onload = resolve;
      script.onerror = reject;
      document.body.appendChild(script);
    });
  };

  const updateBalanceMetaMask = async (addr = account) => {
    if (!window.ethereum || !addr) return;

    try {
      const bal = await window.ethereum.request({
        method: 'eth_getBalance',
        params: [addr, 'latest'],
      });

      const balanceEth = parseInt(bal, 16) / 1e18;
      setBalance(balanceEth.toFixed(6));
    } catch (err) {
      console.error('Error obteniendo balance:', err);
    }
  };

  const updateGasPriceMetaMask = async (web3Instance) => {
    if (!web3Instance) return;

    try {
      const price = await web3Instance.eth.getGasPrice();
      const priceGwei = web3Instance.utils.fromWei(price, 'gwei');
      setGasPrice(parseFloat(priceGwei).toFixed(2));
    } catch (err) {
      console.error('Error obteniendo gas price:', err);
    }
  };

  const sendTransactionMetaMask = async () => {
    if (!window.ethereum || !account || !recipient || !amount) {
      setError('Complete todos los campos');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const amountWei =
        '0x' + Math.floor(parseFloat(amount) * 1e18).toString(16);

      const transactionHash = await window.ethereum.request({
        method: 'eth_sendTransaction',
        params: [
          {
            from: account,
            to: recipient,
            value: amountWei,
            gas: '0x5208',
          },
        ],
      });

      setSuccess(`✓ Transacción exitosa! Hash: ${transactionHash}`);
      setRecipient('');
      setAmount('');

      setTimeout(() => updateBalanceMetaMask(), 2000);
    } catch (err) {
      if (err.code === 4001) {
        setError('Transacción rechazada por el usuario');
      } else {
        setError('Error en transacción: ' + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setBalance('0');
    setPrivateKey('');
    setWalletType(null);
    setChainId(null);
    setSuccess('Billetera desconectada');
  };

  const loadWeb3 = async () => {
    try {
      await loadWeb3Library();
      initWeb3();
    } catch (err) {
      console.error('Error cargando Web3:', err);
    }
  };

  const initWeb3 = () => {
    if (typeof window.Web3 === 'undefined') return;

    const web3Instance = new window.Web3(networks[network].rpc);
    setWeb3(web3Instance);

    if (account && walletType === 'manual') {
      updateBalance(web3Instance);
      updateGasPrice(web3Instance);
    }
  };

  const createWallet = async () => {
    if (!web3) {
      await loadWeb3();
    }

    if (!web3) {
      setError('Error: Web3 no está cargado');
      return;
    }

    try {
      const newAccount = web3.eth.accounts.create();
      setAccount(newAccount.address);
      setPrivateKey(newAccount.privateKey);
      setWalletType('manual');
      await updateBalance(web3);
      setSuccess('✓ Billetera creada exitosamente');
      setError('');
    } catch (err) {
      setError('Error creando billetera: ' + err.message);
    }
  };

  const importWallet = async () => {
    if (!web3) {
      await loadWeb3();
    }

    if (!privateKey) {
      setError('Ingresa una clave privada');
      return;
    }

    if (!web3) {
      setError('Error: Web3 no está cargado');
      return;
    }

    try {
      const key = privateKey.startsWith('0x') ? privateKey : '0x' + privateKey;
      const importedAccount = web3.eth.accounts.privateKeyToAccount(key);
      setAccount(importedAccount.address);
      setWalletType('manual');
      await updateBalance(web3);
      setSuccess('✓ Billetera importada exitosamente');
      setError('');
    } catch (err) {
      setError('Clave privada inválida');
    }
  };

  const updateBalance = async (web3Instance) => {
    if (!account || !web3Instance) return;

    try {
      const balanceWei = await web3Instance.eth.getBalance(account);
      const balanceEth = web3Instance.utils.fromWei(balanceWei, 'ether');
      setBalance(parseFloat(balanceEth).toFixed(6));
    } catch (err) {
      console.error('Error obteniendo balance:', err);
    }
  };

  const updateGasPrice = async (web3Instance) => {
    if (!web3Instance) return;

    try {
      const price = await web3Instance.eth.getGasPrice();
      const priceGwei = web3Instance.utils.fromWei(price, 'gwei');
      setGasPrice(parseFloat(priceGwei).toFixed(2));
    } catch (err) {
      console.error('Error obteniendo gas price:', err);
    }
  };

  const sendTransaction = async () => {
    if (!web3 || !account || !recipient || !amount || !privateKey) {
      setError('Complete todos los campos');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const amountWei = web3.utils.toWei(amount, 'ether');
      const gasPriceWei = await web3.eth.getGasPrice();
      const gasLimit = 21000;

      const tx = {
        from: account,
        to: recipient,
        value: amountWei,
        gas: gasLimit,
        gasPrice: gasPriceWei,
        chainId: networks[network].chainId,
      };

      const signedTx = await web3.eth.accounts.signTransaction(tx, privateKey);
      const receipt = await web3.eth.sendSignedTransaction(
        signedTx.rawTransaction
      );

      setSuccess(`✓ Transacción exitosa! Hash: ${receipt.transactionHash}`);
      setRecipient('');
      setAmount('');
      await updateBalance(web3);
    } catch (err) {
      setError('Error en transacción: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getNetworkName = () => {
    const networkMap = {
      1: 'Ethereum Mainnet',
      11155111: 'Sepolia Testnet',
      137: 'Polygon',
      56: 'BSC',
    };
    return networkMap[chainId] || `Chain ID: ${chainId}`;
  };

  const getExplorerUrl = () => {
    if (walletType === 'metamask') {
      const explorerMap = {
        1: 'https://etherscan.io',
        11155111: 'https://sepolia.etherscan.io',
        137: 'https://polygonscan.com',
        56: 'https://bscscan.com',
      };
      return explorerMap[chainId] || 'https://etherscan.io';
    }
    return networks[network].explorer;
  };

  return (
    <div className="min-h-screen bg-black p-3 sm:p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-gray-900 to-blue-950 border border-blue-900/50 rounded-xl p-4 sm:p-6 mb-4 sm:mb-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="bg-blue-600 p-2 sm:p-3 rounded-lg">
                <Wallet className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
              </div>
              <div>
                <h1 className="text-lg sm:text-2xl font-bold text-white">
                  Crypto Wallet
                </h1>
                <p className="text-blue-400 text-xs sm:text-sm">
                  Billetera Profesional EVM
                </p>
              </div>
            </div>
            {account && (
              <button
                onClick={disconnectWallet}
                className="text-gray-400 hover:text-red-400 transition p-2"
                title="Desconectar"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="lg:col-span-1 space-y-3 sm:space-y-4">
            {!account && (
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 sm:p-5">
                <h3 className="text-white font-semibold mb-3 sm:mb-4 flex items-center gap-2 text-sm sm:text-base">
                  <Link className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
                  Conectar Billetera
                </h3>

                {isMetaMaskInstalled ? (
                  <button
                    onClick={connectMetaMask}
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 px-4 rounded-lg font-medium transition shadow-lg disabled:opacity-50 flex items-center justify-center gap-2 mb-3 text-sm sm:text-base"
                  >
                    <span className="text-xl">🦊</span>
                    {loading ? 'Conectando...' : 'MetaMask'}
                  </button>
                ) : (
                  <a
                    href="https://metamask.io/download/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-gray-800 border border-gray-700 text-gray-300 py-3 px-4 rounded-lg font-medium hover:bg-gray-750 transition block text-center mb-3 text-sm sm:text-base"
                  >
                    Instalar MetaMask
                  </a>
                )}

                <div className="relative my-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-800"></div>
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="px-2 bg-gray-900 text-gray-500">
                      o usar manualmente
                    </span>
                  </div>
                </div>

                <select
                  value={network}
                  onChange={(e) => setNetwork(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-3 py-2 text-sm mb-3 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                >
                  {Object.entries(networks).map(([key, net]) => (
                    <option key={key} value={key} className="bg-gray-900">
                      {net.name}
                    </option>
                  ))}
                </select>

                <button
                  onClick={createWallet}
                  className="w-full bg-blue-900 hover:bg-blue-800 text-white py-2.5 px-4 rounded-lg font-medium transition border border-blue-800 mb-2 text-sm sm:text-base"
                >
                  Crear Nueva
                </button>

                <input
                  type="password"
                  placeholder="Clave privada (importar)"
                  value={privateKey}
                  onChange={(e) => setPrivateKey(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-3 py-2 text-xs sm:text-sm placeholder-gray-500 focus:ring-2 focus:ring-blue-600 focus:outline-none mb-2"
                />

                <button
                  onClick={importWallet}
                  className="w-full bg-gray-800 hover:bg-gray-750 text-white py-2.5 px-4 rounded-lg font-medium transition border border-gray-700 text-sm sm:text-base"
                >
                  Importar
                </button>
              </div>
            )}

            {account && (
              <>
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                  <h3 className="text-white font-semibold mb-3 text-sm">
                    Información de Red
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Red:</span>
                      <span className="text-blue-400 font-medium text-xs sm:text-sm">
                        {walletType === 'metamask'
                          ? getNetworkName()
                          : networks[network].name}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Tipo:</span>
                      <span className="text-gray-300">
                        {walletType === 'metamask'
                          ? '🦊 MetaMask'
                          : '🔑 Manual'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Gas:</span>
                      <span className="text-gray-300">{gasPrice} Gwei</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                  <h3 className="text-white font-semibold mb-3 text-sm">
                    Explorador
                  </h3>
                  <a
                    href={`${getExplorerUrl()}/address/${account}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-blue-400 hover:text-blue-300 text-sm transition group"
                  >
                    <span>Ver en Blockchain</span>
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </>
            )}
          </div>

          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {account ? (
              <>
                <div className="bg-gradient-to-br from-blue-950 to-blue-900 border border-blue-800 rounded-xl p-5 sm:p-6 shadow-xl">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-blue-300 text-xs sm:text-sm mb-1">
                        Balance Total
                      </p>
                      <h2 className="text-3xl sm:text-4xl font-bold text-white">
                        {balance}
                      </h2>
                      <p className="text-blue-400 text-xs sm:text-sm mt-1">
                        ETH
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        walletType === 'metamask'
                          ? updateBalanceMetaMask()
                          : updateBalance(web3)
                      }
                      className="bg-blue-900/50 hover:bg-blue-800/50 p-2 rounded-lg transition"
                      title="Actualizar"
                    >
                      <RefreshCw className="w-5 h-5 text-blue-300" />
                    </button>
                  </div>
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 sm:p-5">
                  <label className="block text-gray-400 text-xs sm:text-sm font-medium mb-2">
                    Dirección de Billetera
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={account}
                      readOnly
                      className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-white text-xs sm:text-sm font-mono overflow-x-auto"
                    />
                    <button
                      onClick={() => copyToClipboard(account)}
                      className="bg-blue-900 hover:bg-blue-800 border border-blue-800 px-3 sm:px-4 rounded-lg transition flex-shrink-0"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4 sm:w-5 sm:h-5 text-blue-300" />
                      )}
                    </button>
                  </div>
                </div>

                {walletType === 'manual' && privateKey && (
                  <div className="bg-gray-900 border border-red-900/50 rounded-xl p-5">
                    <label className="block text-red-400 text-sm font-medium mb-2 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      Clave Privada (Confidencial)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type={showPrivateKey ? 'text' : 'password'}
                        value={privateKey}
                        readOnly
                        className="flex-1 bg-gray-800 border border-red-900/50 rounded-lg px-4 py-3 text-white text-sm font-mono overflow-x-auto"
                      />
                      <button
                        onClick={() => setShowPrivateKey(!showPrivateKey)}
                        className="bg-gray-800 hover:bg-gray-750 border border-gray-700 px-4 rounded-lg transition"
                      >
                        {showPrivateKey ? (
                          <EyeOff className="w-5 h-5 text-gray-400" />
                        ) : (
                          <Eye className="w-5 h-5 text-gray-400" />
                        )}
                      </button>
                    </div>
                  </div>
                )}

                <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-4 sm:mb-5 flex items-center gap-2">
                    <Send className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
                    Enviar Transacción
                  </h3>

                  <div className="space-y-3 sm:space-y-4">
                    <div>
                      <label className="block text-gray-400 text-xs sm:text-sm font-medium mb-2">
                        Dirección Destinatario
                      </label>
                      <input
                        type="text"
                        placeholder="0x..."
                        value={recipient}
                        onChange={(e) => setRecipient(e.target.value)}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-600 focus:outline-none font-mono text-xs sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-400 text-xs sm:text-sm font-medium mb-2">
                        Cantidad (ETH)
                      </label>
                      <input
                        type="number"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        step="0.001"
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-600 focus:outline-none text-sm sm:text-base"
                      />
                    </div>

                    <button
                      onClick={
                        walletType === 'metamask'
                          ? sendTransactionMetaMask
                          : sendTransaction
                      }
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 sm:py-4 rounded-lg font-semibold transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                    >
                      {loading ? 'Procesando...' : 'Enviar Transacción'}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="bg-red-950/50 border border-red-900 rounded-xl p-4 flex gap-3">
                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <p className="text-red-200 text-sm">{error}</p>
                  </div>
                )}

                {success && (
                  <div className="bg-green-950/50 border border-green-900 rounded-xl p-4 flex gap-3">
                    <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <p className="text-green-200 text-sm break-all">
                      {success}
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-12 text-center">
                <div className="bg-blue-900/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wallet className="w-10 h-10 text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Bienvenido a tu Billetera Cripto
                </h3>
                <p className="text-gray-400 mb-6">
                  Conecta MetaMask o crea una nueva billetera para comenzar
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 bg-yellow-950/30 border border-yellow-900/50 rounded-xl p-4">
          <p className="text-yellow-300 text-sm">
            <strong>⚠️ Aviso de Seguridad:</strong>{' '}
            {walletType === 'metamask'
              ? 'MetaMask gestiona tus claves de forma segura. Esta aplicación solo solicita permisos para transacciones.'
              : 'Nunca compartas tu clave privada. Para cantidades grandes usa hardware wallets (Ledger/Trezor).'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CryptoWallet;
