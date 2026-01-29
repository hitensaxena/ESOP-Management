import { Card, CardHeader } from '../components/ui/Card';

export const Activity = () => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader title="Activity" description="Recent actions and events across the ESOP system" />
        <div className="text-sm text-gray-600">
          Activity feed and timeline will be implemented here.
        </div>
      </Card>
    </div>
  );
};
