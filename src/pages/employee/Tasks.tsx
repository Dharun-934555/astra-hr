import React from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import { useTaskStore } from '../../store/useTaskStore';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { CheckSquare, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export function EmployeeTasks() {
    const user = useAuthStore((state) => state.user);
    const tasks = useTaskStore((state) => state.tasks).filter(t => t.employeeId === user?.id);
    const updateTaskStatus = useTaskStore((state) => state.updateTaskStatus);

    const handleComplete = (taskId: string) => {
        updateTaskStatus(taskId, 'Completed');
        toast.success('Task marked as completed!');
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold leading-7 text-gray-900">My Tasks</h2>
                <p className="mt-1 text-sm text-gray-500">View and manage tasks assigned to you by HR.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tasks.map((task) => (
                    <Card key={task.id} className="flex flex-col">
                        <div className="p-6 flex-1 flex flex-col">
                            <div className="flex justify-between items-start mb-4">
                                <Badge variant={task.priority === 'High' ? 'danger' : task.priority === 'Medium' ? 'warning' : 'info'}>
                                    {task.priority} Priority
                                </Badge>
                                <Badge variant={task.status === 'Completed' ? 'success' : 'default'}>
                                    {task.status}
                                </Badge>
                            </div>

                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{task.title}</h3>
                            <p className="text-sm text-gray-500 flex-1 mb-6 break-words">{task.description}</p>

                            <div className="flex items-center justify-between text-sm text-gray-500 mt-auto pt-4 border-t border-gray-100">
                                <div className="flex items-center">
                                    <CheckSquare className="h-4 w-4 mr-1.5 text-gray-400" />
                                    Due {new Date(task.dueDate).toLocaleDateString()}
                                </div>
                            </div>
                        </div>

                        {task.status === 'Pending' && (
                            <div className="px-6 pb-6 pt-0">
                                <Button
                                    className="w-full bg-primary-50 text-primary-700 hover:bg-primary-100 hover:text-primary-800"
                                    onClick={() => handleComplete(task.id)}
                                >
                                    <CheckCircle2 className="h-4 w-4 mr-2" />
                                    Mark Complete
                                </Button>
                            </div>
                        )}
                    </Card>
                ))}
            </div>

            {tasks.length === 0 && (
                <Card className="p-12 text-center flex flex-col items-center justify-center">
                    <div className="h-16 w-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                        <CheckSquare className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">No tasks assigned</h3>
                    <p className="mt-1 text-sm text-gray-500 max-w-sm">
                        HR hasn't assigned any tasks to you yet. Check back later!
                    </p>
                </Card>
            )}
        </div>
    );
}
