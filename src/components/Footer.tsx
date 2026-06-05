export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} الدرع الوردي. جميع الحقوق محفوظة.
          </p>
          <p className="text-gray-400 text-xs">
            هذا التطبيق هو نموذج أولي لأغراض التوعية ولا يغني عن الاستشارة الطبية المتخصصة.
          </p>
        </div>
      </div>
    </footer>
  );
}
