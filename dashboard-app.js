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
            <button onClick={() => window.location.reload()} className="btn-primary">
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function DashboardApp() {
  try {
    const [language, setLanguage] = React.useState('en');

    React.useEffect(() => {
      OfflineManager.init();
    }, []);

    return (
      <LanguageContext.Provider value={{ language, setLanguage }}>
        <div className="min-h-screen bg-gray-50" data-name="dashboard-app" data-file="dashboard-app.js">
          <DashboardHeader />
          <OfflineIndicator />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid lg:grid-cols-2 gap-8">
              <SymptomChecker />
              <VideoConsultation />
            </div>
            <div className="mt-8 grid lg:grid-cols-2 gap-8">
              <PrescriptionTranslator />
              <MedicineScanner />
            </div>
            <div className="mt-8 grid lg:grid-cols-2 gap-8">
              <MedicineExpiry />
            </div>
            <div className="mt-8 grid lg:grid-cols-2 gap-8">
              <MedicineExpiry />
            </div>
            <div className="mt-8 grid lg:grid-cols-2 gap-8">
              <InfrastructureStatus />
              <ReminderSystem />
            </div>
            <ChatbotAssistant />
          </main>
        </div>
      </LanguageContext.Provider>
    );
  } catch (error) {
    console.error('DashboardApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <DashboardApp />
  </ErrorBoundary>
);