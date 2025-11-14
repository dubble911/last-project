class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">We're sorry, but something unexpected happened.</p>
            <button onClick={() => window.location.reload()} className="px-6 py-3 bg-[var(--primary-color)] text-white rounded-lg">
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function AuthorityDashboardApp() {
  try {
    const [refreshKey, setRefreshKey] = React.useState(0);

    const handleRefresh = () => {
      setRefreshKey(prev => prev + 1);
    };

    return (
      <div className="min-h-screen bg-gray-50" data-name="authority-dashboard-app" data-file="authority-dashboard-app.js">
        <AuthorityHeader onRefresh={handleRefresh} />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <MetricsOverview key={`metrics-${refreshKey}`} />
          <div className="mt-8">
            <OutbreakDetection key={`outbreak-${refreshKey}`} />
          </div>
          <div className="mt-8">
            <VillageHealthMap key={`map-${refreshKey}`} />
          </div>
          <div className="mt-8">
            <ResourceAllocation key={`resources-${refreshKey}`} />
          </div>
        </main>
      </div>
    );
  } catch (error) {
    console.error('AuthorityDashboardApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <AuthorityDashboardApp />
  </ErrorBoundary>
);