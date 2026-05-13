import Header from '@/components/ui/Header';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function MessagesPage() {
  return (
    <main className="flex flex-col gap-4 pb-20 px-2 pt-4">
      <Header title="Messages" />
      <Card className="flex flex-col gap-3 items-center justify-center min-h-[200px]">
        <div className="text-4xl">🤖</div>
        <div className="text-lg text-white font-semibold">AI Assistant</div>
        <div className="text-gray-400 text-center text-sm">Start a conversation with your AI assistant. (Coming soon)</div>
        <Button className="w-auto px-4 py-2 text-sm">Message AI</Button>
      </Card>
    </main>
  );
}
