import React, { useState } from 'react';
import { trustApi } from '../services/api';
import { QrCode, ShieldCheck, MapPin, Camera, Send } from 'lucide-react';
import { useOrders } from '../hooks/useOrders';
import { QRCodeSVG } from 'qrcode.react';

const VerificationView: React.FC = () => {
  const { orders } = useOrders();
  const [selectedOrder, setSelectedOrder] = useState<string>('');
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleGenerateQR = async () => {
    if (!selectedOrder) return;
    try {
      const res = await trustApi.generateQR(parseInt(selectedOrder));
      if (res.data && res.data.success) {
        setQrCode(res.data.data.qr_code);
        setSuccess(false);
      }
    } catch (err) {
      console.error('QR Generation Error:', err);
      alert('Failed to generate QR. Ensure backend is running.');
    }
  };

  const handleSimulateVerification = async () => {
    if (!qrCode) return;
    setVerifying(true);
    try {
      const res = await trustApi.verifyDelivery({
        qr_code: qrCode,
        proof_image_url: 'https://example.com/proof.jpg',
        gps_location: '12.9716° N, 77.5946° E'
      });
      if (res.data && res.data.success) {
        setSuccess(true);
        setQrCode(null);
      }
    } catch (err) {
      console.error('Verification Error:', err);
      alert('Verification failed.');
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Shipment Verification Hub</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Step 1: Seller Side */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
            <QrCode className="text-blue-600" size={20} />
            Seller: Dispatch & QR Generation
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Order to Ship</label>
              <select 
                value={selectedOrder}
                onChange={(e) => setSelectedOrder(e.target.value)}
                className="w-full p-2 border rounded-lg"
              >
                <option value="">-- Select Order --</option>
                {orders.map(o => (
                  <option key={o.id} value={o.id}>{o.order_number || `ORD-${o.id}`} - {o.product_name}</option>
                ))}
              </select>
            </div>
            <button 
              onClick={handleGenerateQR}
              disabled={!selectedOrder}
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700 disabled:bg-gray-300 transition-colors"
            >
              Generate Shipment QR
            </button>

            {qrCode && (
              <div className="mt-6 p-6 bg-white border-2 border-dashed border-gray-200 rounded-lg text-center flex flex-col items-center">
                <div className="p-4 bg-white border border-gray-100 rounded-xl shadow-sm mb-3">
                  <QRCodeSVG value={qrCode} size={160} level="H" includeMargin={true} />
                </div>
                <p className="text-[10px] font-mono text-gray-400 break-all max-w-[200px]">{qrCode}</p>
                <p className="text-sm mt-3 text-blue-600 font-bold">Scannable Shipment Label</p>
              </div>
            )}
          </div>
        </div>

        {/* Step 2: Buyer Side */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
            <ShieldCheck className="text-green-600" size={20} />
            Buyer: Verify & Release Escrow
          </h3>
          
          {!qrCode && !success && (
            <div className="h-48 flex items-center justify-center text-gray-400 italic text-center">
              Generate a QR code on the left to simulate buyer scanning.
            </div>
          )}

          {qrCode && (
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                <p className="text-sm text-green-800 font-medium flex items-center gap-2">
                  <Camera size={16} /> Proof of Delivery Ready
                </p>
                <p className="text-sm text-green-800 font-medium flex items-center gap-2 mt-1">
                  <MapPin size={16} /> GPS: 12.9716° N, 77.5946° E
                </p>
              </div>
              <button 
                onClick={handleSimulateVerification}
                disabled={verifying}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 flex items-center justify-center gap-2 transition-colors"
              >
                {verifying ? 'Verifying...' : <><Send size={18}/> Confirm Receipt & Release Payment</>}
              </button>
            </div>
          )}

          {success && (
                          <div className="text-center p-8">
                          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <ShieldCheck size={32} />
                          </div>
                          <h4 className="text-xl font-bold text-gray-800">Payment Released!</h4>
                          <p className="text-gray-500 mt-2 font-medium">Delivery verified via QR scan. Funds transferred.</p>
                          
                          <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center gap-2">
                            <TrendingUp size={20} className="text-blue-600" />
                            <span className="text-sm font-bold text-blue-800 uppercase tracking-widest">+1.5 Trust Score Awarded</span>
                          </div>
            
                          <button 
                            onClick={() => setSuccess(false)}
                            className="mt-8 text-blue-600 font-bold hover:underline"
                          >
                            Verify another shipment
                          </button>
                        </div>
            
          )}
        </div>
      </div>
    </div>
  );
};

export default VerificationView;
