import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useQuery } from '@tanstack/react-query';
import { boardsApi } from '@/api/boards.api';
import { Button } from '@/components/atoms/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/atoms/Card';
import translations from '@/i18n/he.json';

export function DashboardPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, loadUser } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      loadUser();
    }
  }, [isAuthenticated, navigate, loadUser]);

  const { data: boards = [], isLoading } = useQuery({
    queryKey: ['boards'],
    queryFn: () => boardsApi.getBoards(),
    enabled: isAuthenticated,
  });

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">{translations.common.loading}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {translations.dashboard.title}
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                שלום, {user.firstName} {user.lastName} ({translations.roles[user.role]})
              </p>
            </div>
            <Button onClick={() => useAuth.getState().logout()}>
              {translations.auth.logout}
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">
                {translations.dashboard.totalTasks}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">0</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">
                {translations.dashboard.inProgress}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-blue-600">0</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">
                {translations.dashboard.completedToday}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-600">0</p>
            </CardContent>
          </Card>
        </div>

        {/* Boards */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>{translations.board.boards}</CardTitle>
              <Button onClick={() => navigate('/boards/new')}>
                {translations.board.createBoard}
              </Button>
            </div>
            <CardDescription>
              {boards.length > 0
                ? `יש לך ${boards.length} לוחות פעילים`
                : 'אין לוחות פעילים'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p>{translations.common.loading}</p>
            ) : boards.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 mb-4">עדיין לא נוצרו לוחות</p>
                <Button onClick={() => navigate('/boards/new')}>
                  צור את הלוח הראשון שלך
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {boards.map((board) => (
                  <Card
                    key={board.id}
                    className="cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => navigate(`/boards/${board.id}`)}
                  >
                    <CardHeader>
                      <CardTitle className="text-lg">{board.titleHe}</CardTitle>
                      <CardDescription>
                        {board.department?.nameHe || 'ללא מחלקה'}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600">{board.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
