import './PolicyDialog.css';

export default function PolicyDialog({ onClose }) {
  return (
    <div className="policy-dialog-overlay" onClick={onClose}>
      <div className="policy-dialog" onClick={(e) => e.stopPropagation()}>
        <h2>Terms &amp; Policies</h2>
        <p>
          By using this application, you agree to our Terms of Service and
          Privacy Policy. We collect only the information necessary to
          provide the service and will never share your data with third
          parties without your consent.
        </p>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
