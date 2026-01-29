import { Card, CardHeader } from '../components/ui/Card';

export const Manage = () => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader title="Manage" description="Manage employees, grants, and ESOP operations" />
        <div className="text-sm text-gray-600">
          Management interface will be implemented here.
        </div>
      </Card>
    </div>
  );
};
