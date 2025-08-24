import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { ethers } from 'ethers';
import { AIDataMarketplaceABI, CONTRACT_ADDRESS } from '../contracts/contractABI';
import ChatBot from '../components/ChatBot';

export default function AITraining({ account, provider }) {
  const [availableDatasets, setAvailableDatasets] = useState([]);
  const [selectedDataset, setSelectedDataset] = useState(null);
  const [trainingConfig, setTrainingConfig] = useState({
    modelType: 'classification',
    epochs: 100,
    batchSize: 32,
    learningRate: 0.001,
    validationSplit: 0.2
  });
  const [trainingStatus, setTrainingStatus] = useState('idle'); // idle, training, completed, failed
  const [trainingProgress, setTrainingProgress] = useState(0);
  const [trainingResults, setTrainingResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (provider && account) {
      loadUserDatasets();
    }
  }, [provider, account]);

  const loadUserDatasets = async () => {
    try {
      setLoading(true);
      
      const contract = new ethers.Contract(CONTRACT_ADDRESS, AIDataMarketplaceABI, provider);
      const userPurchases = await contract.getUserPurchases(account);
      
      // Mock available datasets for demonstration
      const mockDatasets = [
        {
          id: 1,
          name: 'Chest X-Ray Dataset',
          description: 'Medical imaging dataset for pneumonia detection',
          dataType: 'medical',
          size: '15.2 GB',
          samples: 5000,
          features: 224,
          classes: 2,
          price: '0.5 AVAX'
        },
        {
          id: 2,
          name: 'Financial Transaction Dataset',
          description: 'Credit card transaction data for fraud detection',
          dataType: 'financial',
          size: '8.7 GB',
          samples: 10000,
          features: 30,
          classes: 2,
          price: '0.3 AVAX'
        },
        {
          id: 3,
          name: 'E-commerce Customer Dataset',
          description: 'Customer behavior data for recommendation systems',
          dataType: 'behavioral',
          size: '22.1 GB',
          samples: 50000,
          features: 50,
          classes: 5,
          price: '0.8 AVAX'
        }
      ];
      
      setAvailableDatasets(mockDatasets);
      
    } catch (error) {
      console.error('Error loading datasets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleConfigChange = (field, value) => {
    setTrainingConfig(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const startTraining = async () => {
    if (!selectedDataset) {
      alert('Please select a dataset first');
      return;
    }

    setTrainingStatus('training');
    setTrainingProgress(0);

    // Simulate training progress
    const interval = setInterval(() => {
      setTrainingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          completeTraining();
          return 100;
        }
        return prev + Math.random() * 5;
      });
    }, 1000);
  };

  const completeTraining = () => {
    setTrainingStatus('completed');
    
    // Generate mock training results
    const mockResults = {
      accuracy: 85 + Math.random() * 15,
      precision: 80 + Math.random() * 15,
      recall: 82 + Math.random() * 15,
      f1Score: 83 + Math.random() * 15,
      trainingTime: `${Math.floor(Math.random() * 3) + 1}h ${Math.floor(Math.random() * 60)}m`,
      modelSize: `${(Math.random() * 500 + 100).toFixed(1)} MB`,
      parameters: Math.floor(Math.random() * 1000000 + 100000)
    };
    
    setTrainingResults(mockResults);
  };

  const getModelTypeOptions = () => {
    const options = {
      classification: [
        { value: 'cnn', label: 'Convolutional Neural Network (CNN)' },
        { value: 'rnn', label: 'Recurrent Neural Network (RNN)' },
        { value: 'transformer', label: 'Transformer' },
        { value: 'random_forest', label: 'Random Forest' },
        { value: 'svm', label: 'Support Vector Machine (SVM)' }
      ],
      regression: [
        { value: 'linear', label: 'Linear Regression' },
        { value: 'polynomial', label: 'Polynomial Regression' },
        { value: 'neural_network', label: 'Neural Network' }
      ],
      clustering: [
        { value: 'kmeans', label: 'K-Means Clustering' },
        { value: 'dbscan', label: 'DBSCAN' },
        { value: 'hierarchical', label: 'Hierarchical Clustering' }
      ]
    };
    return options[trainingConfig.modelType] || [];
  };

  const handleViewAnalytics = () => {
    // Save the trained model data to localStorage for analytics page
    if (trainingResults && selectedDataset) {
      const modelData = {
        name: selectedDataset.name,
        dataset: selectedDataset.name,
        accuracy: trainingResults.accuracy,
        precision: trainingResults.precision,
        recall: trainingResults.recall,
        f1Score: trainingResults.f1Score,
        trainingTime: trainingResults.trainingTime,
        modelSize: trainingResults.modelSize,
        parameters: trainingResults.parameters,
        modelType: trainingConfig.modelType,
        architecture: trainingConfig.modelType === 'classification' ? 'CNN' : 'Neural Network',
        createdAt: new Date().toISOString()
      };
      
      localStorage.setItem('newlyTrainedModel', JSON.stringify(modelData));
    }
    
    // Navigate to analytics page
    router.push('/analytics');
  };

  const handleDownloadModel = () => {
    // Create a mock model file for download
    const modelData = {
      name: selectedDataset?.name || 'Trained Model',
      accuracy: trainingResults?.accuracy || 0,
      precision: trainingResults?.precision || 0,
      recall: trainingResults?.recall || 0,
      f1Score: trainingResults?.f1Score || 0,
      trainingTime: trainingResults?.trainingTime || '',
      modelSize: trainingResults?.modelSize || '',
      parameters: trainingResults?.parameters || 0,
      dataset: selectedDataset?.name || '',
      modelType: trainingConfig.modelType,
      architecture: trainingConfig.modelType === 'classification' ? 'CNN' : 'Neural Network',
      createdAt: new Date().toISOString()
    };

    // Create and download JSON file
    const dataStr = JSON.stringify(modelData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${modelData.name.replace(/\s+/g, '_')}_model.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    alert('Model downloaded successfully!');
  };

  const handleDeployModel = async () => {
    try {
      // Simulate model deployment
      alert('🚀 Deploying model... This may take a few moments.');
      
      // Mock deployment process
      setTimeout(() => {
        alert('✅ Model deployed successfully!\n\nYour model is now available for inference and can be accessed via API endpoints.\n\nAPI Endpoint: https://api.yourplatform.com/models/' + Date.now() + '\nStatus: Active\nInference: Ready');
      }, 2000);
      
    } catch (error) {
      console.error('Deployment error:', error);
      alert('Failed to deploy model: ' + error.message);
    }
  };

  if (loading) {
    return (
      <div className="ai-training-page">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading AI training interface...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ai-training-page">
      <div className="container">
        <div className="page-header">
          <h1>🤖 AI Model Training</h1>
          <p>Train machine learning models on your purchased datasets</p>
        </div>

        <div className="training-interface">
          {/* Dataset Selection */}
          <div className="section-card">
            <h2>📊 Select Dataset</h2>
            <div className="datasets-grid">
              {availableDatasets.map((dataset) => (
                <div 
                  key={dataset.id} 
                  className={`dataset-card ${selectedDataset?.id === dataset.id ? 'selected' : ''}`}
                  onClick={() => setSelectedDataset(dataset)}
                >
                  <div className="dataset-header">
                    <h3>{dataset.name}</h3>
                    <span className="dataset-type">{dataset.dataType}</span>
                  </div>
                  <p className="dataset-description">{dataset.description}</p>
                  <div className="dataset-stats">
                    <span>📁 {dataset.size}</span>
                    <span>📊 {dataset.samples.toLocaleString()} samples</span>
                    <span>🎯 {dataset.classes} classes</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Training Configuration */}
          <div className="section-card">
            <h2>⚙️ Training Configuration</h2>
            <div className="config-grid">
              <div className="config-item">
                <label htmlFor="model-type-select">Model Type</label>
                <select
                  id="model-type-select"
                  name="modelType"
                  value={trainingConfig.modelType}
                  onChange={(e) => handleConfigChange('modelType', e.target.value)}
                  aria-label="Select model type for training"
                >
                  <option value="classification">Classification</option>
                  <option value="regression">Regression</option>
                  <option value="clustering">Clustering</option>
                </select>
              </div>

              <div className="config-item">
                <label htmlFor="model-architecture-select">Model Architecture</label>
                <select
                  id="model-architecture-select"
                  name="modelArchitecture"
                  aria-label="Select model architecture"
                >
                  {getModelTypeOptions().map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="config-item">
                <label htmlFor="epochs-input">Epochs</label>
                <input
                  id="epochs-input"
                  name="epochs"
                  type="number"
                  value={trainingConfig.epochs}
                  onChange={(e) => handleConfigChange('epochs', parseInt(e.target.value))}
                  min="1"
                  max="1000"
                  aria-label="Number of training epochs"
                />
              </div>

              <div className="config-item">
                <label htmlFor="batch-size-input">Batch Size</label>
                <input
                  id="batch-size-input"
                  name="batchSize"
                  type="number"
                  value={trainingConfig.batchSize}
                  onChange={(e) => handleConfigChange('batchSize', parseInt(e.target.value))}
                  min="1"
                  max="512"
                  aria-label="Training batch size"
                />
              </div>

              <div className="config-item">
                <label htmlFor="learning-rate-input">Learning Rate</label>
                <input
                  id="learning-rate-input"
                  name="learningRate"
                  type="number"
                  value={trainingConfig.learningRate}
                  onChange={(e) => handleConfigChange('learningRate', parseFloat(e.target.value))}
                  step="0.0001"
                  min="0.0001"
                  max="1"
                  aria-label="Model learning rate"
                />
              </div>

              <div className="config-item">
                <label htmlFor="validation-split-input">Validation Split</label>
                <input
                  id="validation-split-input"
                  name="validationSplit"
                  type="number"
                  value={trainingConfig.validationSplit}
                  onChange={(e) => handleConfigChange('validationSplit', parseFloat(e.target.value))}
                  step="0.1"
                  min="0.1"
                  max="0.5"
                  aria-label="Validation data split percentage"
                />
              </div>
            </div>
          </div>

          {/* Training Control */}
          <div className="section-card">
            <h2>🚀 Start Training</h2>
            <div className="training-controls">
              {trainingStatus === 'idle' && (
                <button 
                  className="btn btn-primary btn-large"
                  onClick={startTraining}
                  disabled={!selectedDataset}
                >
                  Start Training
                </button>
              )}

              {trainingStatus === 'training' && (
                <div className="training-progress">
                  <div className="progress-header">
                    <h3>Training in Progress...</h3>
                    <span className="progress-percentage">{Math.round(trainingProgress)}%</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ width: `${trainingProgress}%` }}
                    ></div>
                  </div>
                  <div className="training-stats">
                    <span>⏱️ ETA: {Math.round((100 - trainingProgress) / 5)} minutes</span>
                    <span>🔥 Loss: {(0.5 - trainingProgress / 200).toFixed(4)}</span>
                    <span>📈 Accuracy: {(trainingProgress * 0.8).toFixed(1)}%</span>
                  </div>
                </div>
              )}

              {trainingStatus === 'completed' && trainingResults && (
                <div className="training-results">
                  <div className="results-header">
                    <h3>✅ Training Completed!</h3>
                    <p>Model trained successfully on {selectedDataset?.name}</p>
                  </div>
                  
                  <div className="results-metrics">
                    <div className="metric-item">
                      <span className="metric-label">Accuracy</span>
                      <span className="metric-value">{trainingResults.accuracy.toFixed(1)}%</span>
                    </div>
                    <div className="metric-item">
                      <span className="metric-label">Precision</span>
                      <span className="metric-value">{trainingResults.precision.toFixed(1)}%</span>
                    </div>
                    <div className="metric-item">
                      <span className="metric-label">Recall</span>
                      <span className="metric-value">{trainingResults.recall.toFixed(1)}%</span>
                    </div>
                    <div className="metric-item">
                      <span className="metric-label">F1 Score</span>
                      <span className="metric-value">{trainingResults.f1Score.toFixed(1)}%</span>
                    </div>
                    <div className="metric-item">
                      <span className="metric-label">Training Time</span>
                      <span className="metric-value">{trainingResults.trainingTime}</span>
                    </div>
                    <div className="metric-item">
                      <span className="metric-label">Model Size</span>
                      <span className="metric-value">{trainingResults.modelSize}</span>
                    </div>
                  </div>

                  <div className="results-actions">
                    <button 
                      className="btn btn-primary"
                      onClick={handleViewAnalytics}
                    >
                      View in Analytics
                    </button>
                    <button 
                      className="btn btn-secondary"
                      onClick={handleDownloadModel}
                    >
                      Download Model
                    </button>
                    <button 
                      className="btn btn-outline"
                      onClick={handleDeployModel}
                    >
                      Deploy Model
                    </button>
                    <button 
                      className="btn btn-secondary"
                      onClick={() => {
                        setTrainingStatus('idle');
                        setTrainingProgress(0);
                        setTrainingResults(null);
                      }}
                    >
                      Train Another Model
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Training Tips */}
          <div className="section-card">
            <h2>💡 Training Tips</h2>
            <div className="tips-grid">
              <div className="tip">
                <h4>🎯 Choose the Right Model</h4>
                <p>Select model architecture based on your data type and problem complexity.</p>
              </div>
              <div className="tip">
                <h4>⚡ Optimize Hyperparameters</h4>
                <p>Experiment with learning rates, batch sizes, and epochs for better performance.</p>
              </div>
              <div className="tip">
                <h4>📊 Monitor Training</h4>
                <p>Watch for overfitting and adjust validation split accordingly.</p>
              </div>
              <div className="tip">
                <h4>🔄 Iterate and Improve</h4>
                <p>Use results to refine your model and try different configurations.</p>
              </div>
            </div>
          </div>
        </div>

        <ChatBot account={account} />
      </div>
    </div>
  );
}
