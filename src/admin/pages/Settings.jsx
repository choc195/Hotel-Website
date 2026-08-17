import { useState } from 'react';
import toast from 'react-hot-toast';
import { HiSave, HiOfficeBuilding, HiPhone, HiCurrencyDollar, HiClock } from 'react-icons/hi';
import { mockSettings as initialSettings } from '../../data/mockData';

export default function Settings() {
  const [settings, setSettings] = useState(initialSettings);
  const [saving, setSaving] = useState(false);

  const update = (key, value) => setSettings({ ...settings, [key]: value });

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      toast.success('Settings saved');
      setSaving(false);
    }, 500);
  };

  const Section = ({ title, icon: Icon, children }) => (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-4 shadow-sm">
      <h3 className="flex items-center gap-2 font-semibold text-sm text-gray-700 mb-4 pb-3 border-b border-gray-100">
        {Icon && <Icon className="text-gold" />} {title}
      </h3>
      <div className="grid md:grid-cols-2 gap-4">{children}</div>
    </div>
  );

  const Field = ({ label, value, onChange, type = 'text' }) => (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
      <input type={type} value={value || ''} onChange={(e) => onChange(type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
    </div>
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-800">Settings</h1>
          <p className="text-sm text-gray-400 mt-1">Manage your company settings</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="flex items-center gap-1.5 bg-olive text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-olive-dark disabled:opacity-50 transition-colors shadow-lg shadow-olive/10">
          <HiSave /> {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      <Section title="Company Information" icon={HiOfficeBuilding}>
        <Field label="Company Name" value={settings.companyName} onChange={(v) => update('companyName', v)} />
        <Field label="Tagline" value={settings.tagline} onChange={(v) => update('tagline', v)} />
        <Field label="Phone" value={settings.phone} onChange={(v) => update('phone', v)} />
        <Field label="Email" value={settings.email} onChange={(v) => update('email', v)} />
        <div className="md:col-span-2">
          <label className="block text-xs font-medium text-gray-600 mb-1">Address</label>
          <textarea value={settings.address || ''} onChange={(e) => update('address', e.target.value)} rows={2} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
        </div>
        <Field label="GST Number" value={settings.gstNumber} onChange={(v) => update('gstNumber', v)} />
        <Field label="Currency" value={settings.currency} onChange={(v) => update('currency', v)} />
      </Section>

      <Section title="Pricing Settings" icon={HiCurrencyDollar}>
        <Field label="Base Fare per KM (₹)" value={settings.baseFarePerKm} onChange={(v) => update('baseFarePerKm', v)} type="number" />
        <Field label="Minimum Fare (₹)" value={settings.minimumFare} onChange={(v) => update('minimumFare', v)} type="number" />
        <Field label="Cancellation Fee (₹)" value={settings.cancellationFee} onChange={(v) => update('cancellationFee', v)} type="number" />
        <Field label="Waiting Charge (₹/min)" value={settings.waitingCharge} onChange={(v) => update('waitingCharge', v)} type="number" />
        <Field label="Tax Rate (%)" value={settings.taxRate} onChange={(v) => update('taxRate', v)} type="number" />
        <Field label="Booking Advance (%)" value={settings.bookingAdvancePercentage} onChange={(v) => update('bookingAdvancePercentage', v)} type="number" />
      </Section>

      <Section title="Night Charges" icon={HiClock}>
        <Field label="Night Charge Multiplier" value={settings.nightChargeMultiplier} onChange={(v) => update('nightChargeMultiplier', v)} type="number" />
        <Field label="Night Charge From" value={settings.nightChargeFrom} onChange={(v) => update('nightChargeFrom', v)} />
        <Field label="Night Charge Till" value={settings.nightChargeTill} onChange={(v) => update('nightChargeTill', v)} />
      </Section>
    </div>
  );
}
