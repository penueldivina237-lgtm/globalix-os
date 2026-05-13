import Header from '@/components/ui/Header';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function SettingsPage() {
  return (
    <main className="flex flex-col gap-4 pb-20 px-2 pt-4">
      <Header title="Settings" />
      <Card className="flex flex-col gap-2">
        <div className="text-white font-semibold">John Doe</div>
        <div className="text-gray-400 text-sm">john@company.com</div>
      </Card>
      <Card className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-gray-200">Dark Mode</span>
          <input type="checkbox" checked readOnly className="accent-indigo-500 w-5 h-5 rounded" />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-200">Notifications</span>
          <input type="checkbox" checked readOnly className="accent-indigo-500 w-5 h-5 rounded" />
        </div>
      </Card>
      <Button variant="secondary">Logout</Button>
    </main>
  );
}
