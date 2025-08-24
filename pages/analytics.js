import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { AIDataMarketplaceABI, CONTRACT_ADDRESS } from '../contracts/contractABI';
import ChatBot from '../components/ChatBot';

export default function Analytics({ account, provider }) {
  const [analytics, setAnalytics] = useState({
    totalDatasets: 0,
    totalPurchases: 0,
    totalRevenue: 0,
    activeUsers: 0,
    modelPerformance: []
  });
  const [selectedModel, setSelectedModel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('7d');

  useEffect(() => {
    if (provider) {
      loadAnalytics();
    }
  }, [provider, timeRange]);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      
      const contract = new ethers.Contract(CONTRACT_ADDRESS, AIDataMarketplaceABI, provider);
      const stats = await contract.getContractStats();
      
      // Check if there's a newly trained model in localStorage
      const newlyTrainedModel = localStorage.getItem('newlyTrainedModel');
      let additionalModels = [];
      
      if (newlyTrainedModel) {
        try {
          const modelData = JSON.parse(newlyTrainedModel);
          additionalModels = [{
            id: Date.now(), // Use timestamp as unique ID
            name: `${modelData.name} Model`,
            dataset: modelData.dataset,
            accuracy: modelData.accuracy,
            precision: modelData.precision,
            recall: modelData.recall,
            f1Score: modelData.f1Score,
            trainingTime: modelData.trainingTime,
            dataSize: modelData.modelSize,
            status: 'completed',
            createdAt: new Date().toISOString()
          }];
          
          // Clear the localStorage after adding
          localStorage.removeItem('newlyTrainedModel');
        } catch (error) {
          console.error('Error parsing newly trained model:', error);
        }
      }
      
      // Mock analytics data for demonstration
      const mockAnalytics = {
        totalDatasets: stats.totalDatasets.toNumber(),
        totalPurchases: stats.totalPurchases.toNumber(),
        totalRevenue: 125.5, // Mock revenue in AVAX
        activeUsers: 42,
        modelPerformance: [
          {
            id: 1,
            name: 'Medical Image Classifier',
            dataset: 'Chest X-Ray Dataset',
            accuracy: 94.2,
            precision: 92.8,
            recall: 95.1,
            f1Score: 93.9,
            trainingTime: '2h 15m',
            dataSize: '15.2 GB',
            status: 'completed',
            createdAt: new Date(Date.now() - 86400000).toISOString()
          },
          {
            id: 2,
            name: 'Financial Fraud Detector',
            dataset: 'Transaction Dataset',
            accuracy: 89.7,
            precision: 87.3,
            recall: 91.2,
            f1Score: 89.2,
            trainingTime: '1h 45m',
            dataSize: '8.7 GB',
            status: 'completed',
            createdAt: new Date(Date.now() - 172800000).toISOString()
          },
          {
            id: 3,
            name: 'Customer Behavior Predictor',
            dataset: 'E-commerce Dataset',
            accuracy: 91.5,
            precision: 90.1,
            recall: 92.8,
            f1Score: 91.4,
            trainingTime: '3h 30m',
            dataSize: '22.1 GB',
            status: 'training',
            createdAt: new Date(Date.now() - 3600000).toISOString()
          },
          ...additionalModels
        ]
      };
      
      setAnalytics(mockAnalytics);
      
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const getAccuracyColor = (accuracy) => {
    if (accuracy >= 90) return 'text-green-600';
    if (accuracy >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusBadge = (status) => {
    const badges = {
      completed: 'bg-green-100 text-green-800',
      training: 'bg-blue-100 text-blue-800',
      failed: 'bg-red-100 text-red-800'
    };
    return badges[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="analytics-page">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading analytics...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="analytics-page">
      <div className="container">
        <div className="page-header">
          <h1>📊 Analytics Dashboard</h1>
          <p>Monitor AI model performance and marketplace metrics</p>
        </div>

        {/* Time Range Selector */}
        <div className="time-range-selector mb-6">
          <label className="text-sm font-medium text-gray-700 mr-4">Time Range:</label>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
        </div>

        {/* Key Metrics */}
        <div className="metrics-grid mb-8">
          <div className="metric-card">
            <div className="metric-icon">📊</div>
            <div className="metric-content">
              <h3>Total Datasets</h3>
              <p className="metric-value">{analytics.totalDatasets}</p>
              <span className="metric-change positive">+12% from last week</span>
            </div>
          </div>
          
          <div className="metric-card">
            <div className="metric-icon">💰</div>
            <div className="metric-content">
              <h3>Total Revenue</h3>
              <p className="metric-value">{analytics.totalRevenue} AVAX</p>
              <span className="metric-change positive">+8.5% from last week</span>
            </div>
          </div>
          
          <div className="metric-card">
            <div className="metric-icon">👥</div>
            <div className="metric-content">
              <h3>Active Users</h3>
              <p className="metric-value">{analytics.activeUsers}</p>
              <span className="metric-change positive">+15% from last week</span>
            </div>
          </div>
          
          <div className="metric-card">
            <div className="metric-icon">🤖</div>
            <div className="metric-content">
              <h3>Models Trained</h3>
              <p className="metric-value">{analytics.modelPerformance.length}</p>
              <span className="metric-change positive">+3 this week</span>
            </div>
          </div>
        </div>

        {/* AI Model Performance */}
        <div className="model-performance-section">
          <div className="section-header">
            <h2>🤖 AI Model Performance</h2>
            <p>Track the accuracy and performance of your trained models</p>
          </div>

          <div className="models-grid">
            {analytics.modelPerformance.map((model) => (
              <div key={model.id} className="model-card">
                <div className="model-header">
                  <h3>{model.name}</h3>
                  <span className={`status-badge ${getStatusBadge(model.status)}`}>
                    {model.status}
                  </span>
                </div>
                
                <div className="model-details">
                  <p className="dataset-name">Dataset: {model.dataset}</p>
                  <p className="training-time">Training Time: {model.trainingTime}</p>
                  <p className="data-size">Data Size: {model.dataSize}</p>
                </div>

                <div className="performance-metrics">
                  <div className="metric-row">
                    <span className="metric-label">Accuracy:</span>
                    <span className={`metric-value ${getAccuracyColor(model.accuracy)}`}>
                      {model.accuracy}%
                    </span>
                  </div>
                  <div className="metric-row">
                    <span className="metric-label">Precision:</span>
                    <span className="metric-value">{model.precision}%</span>
                  </div>
                  <div className="metric-row">
                    <span className="metric-label">Recall:</span>
                    <span className="metric-value">{model.recall}%</span>
                  </div>
                  <div className="metric-row">
                    <span className="metric-label">F1 Score:</span>
                    <span className="metric-value">{model.f1Score}%</span>
                  </div>
                </div>

                <div className="model-actions">
                  <button 
                    className="btn btn-primary"
                    onClick={() => setSelectedModel(model)}
                  >
                    View Details
                  </button>
                  <button className="btn btn-secondary">
                    Download Model
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Model Details Modal */}
        {selectedModel && (
          <div className="model-modal">
            <div className="modal-content">
              <button className="close-btn" onClick={() => setSelectedModel(null)}>×</button>
              
              <div className="model-detail-header">
                <h2>{selectedModel.name}</h2>
                <span className={`status-badge ${getStatusBadge(selectedModel.status)}`}>
                  {selectedModel.status}
                </span>
              </div>

              <div className="model-detail-content">
                <div className="detail-section">
                  <h3>Dataset Information</h3>
                  <p><strong>Dataset:</strong> {selectedModel.dataset}</p>
                  <p><strong>Data Size:</strong> {selectedModel.dataSize}</p>
                  <p><strong>Training Time:</strong> {selectedModel.trainingTime}</p>
                  <p><strong>Created:</strong> {new Date(selectedModel.createdAt).toLocaleDateString()}</p>
                </div>

                <div className="detail-section">
                  <h3>Performance Metrics</h3>
                  <div className="metrics-grid-detailed">
                    <div className="metric-item">
                      <span className="metric-label">Accuracy</span>
                      <span className={`metric-value ${getAccuracyColor(selectedModel.accuracy)}`}>
                        {selectedModel.accuracy}%
                      </span>
                    </div>
                    <div className="metric-item">
                      <span className="metric-label">Precision</span>
                      <span className="metric-value">{selectedModel.precision}%</span>
                    </div>
                    <div className="metric-item">
                      <span className="metric-label">Recall</span>
                      <span className="metric-value">{selectedModel.recall}%</span>
                    </div>
                    <div className="metric-item">
                      <span className="metric-label">F1 Score</span>
                      <span className="metric-value">{selectedModel.f1Score}%</span>
                    </div>
                  </div>
                </div>

                <div className="detail-section">
                  <h3>Model Actions</h3>
                  <div className="action-buttons">
                    <button className="btn btn-primary">Deploy Model</button>
                    <button className="btn btn-secondary">Download Model</button>
                    <button className="btn btn-outline">Share Results</button>
                    <button className="btn btn-danger">Delete Model</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <ChatBot account={account} />
      </div>
    </div>
  );
}
