'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import axios from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import Layout from '../../components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import Button from '../../components/ui/Button';

interface Task {
  id: number;
  title: string;
  status: 'todo' | 'in_progress' | 'done';
  version: number;
  assigneeId?: number;
}

const statusOptions = [
  { label: 'To Do', value: 'todo' },
  { label: 'In Progress', value: 'in_progress' },
  { label: 'Done', value: 'done' },
];

export default function ProjectDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { token, role } = useAuth();
  const queryClient = useQueryClient();
  const [newTask, setNewTask] = useState('');
  const [mounted, setMounted] = useState(false);
  const [filter, setFilter] = useState<string>('');

  const projectId = Array.isArray(id) ? id[0] : id;
  const tasksKey = ['tasks', projectId ? String(projectId) : ''] as const;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (token === undefined) return;
    if (!token) router.replace('/login');
  }, [token, router]);

  const { data: tasks = [], isLoading: tasksLoading, isError, refetch } = useQuery<Task[], Error>({
    queryKey: tasksKey,
    queryFn: async () => {
      const res = await axios.get(`/projects/${projectId}/tasks`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const raw = res.data || [];
      return raw.map((t: any) => ({
        ...t,
        title: typeof t.title === 'string' ? t.title : (t.name ?? ''),
      }));
    },
    enabled: !!token && !!projectId && mounted,
  });

  const filteredTasks = useMemo(() => {
    if (!filter) return tasks;
    return tasks.filter(t => t.status === filter);
  }, [tasks, filter]);

  const { mutate: createTask, isPending: creatingTask } = useMutation({
    mutationFn: async (payload: { title: string; assigneeId?: number }) =>
      axios.post(
        `/projects/${projectId}/tasks`,
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      ),
    onMutate: async ({ title }: { title: string }) => {
      await queryClient.cancelQueries({ queryKey: tasksKey });
      const previousTasks = queryClient.getQueryData<Task[]>(tasksKey);
      queryClient.setQueryData<Task[]>(tasksKey, old => [
        ...(old || []),
        { id: Math.random(), title, status: 'todo', version: 0 },
      ]);
      setNewTask('');
      return { previousTasks };
    },
    onError: (err, title, context: any) => {
      if (context?.previousTasks) queryClient.setQueryData(tasksKey, context.previousTasks);
      toast.error('Failed to create task');
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: tasksKey }),
  });

  type UpdateInput = { id: number; version: number; changes: Partial<Pick<Task, 'title' | 'status'>> & { assigneeId?: number } };

  const { mutate: updateTask } = useMutation({
    mutationFn: async ({ id, version, changes }: UpdateInput) =>
      axios.patch(
        `/tasks/${id}`,
        { ...changes, version },
        { headers: { Authorization: `Bearer ${token}` } }
      ),
    onMutate: async (input: UpdateInput) => {
      await queryClient.cancelQueries({ queryKey: tasksKey });
      const previousTasks = queryClient.getQueryData<Task[]>(tasksKey);
      queryClient.setQueryData<Task[]>(tasksKey, old =>
        old?.map(t => (t.id === input.id ? { ...t, ...input.changes } : t))
      );
      return { previousTasks };
    },
    onError: (err: any, _input: UpdateInput, context: any) => {
      if (context?.previousTasks) queryClient.setQueryData(tasksKey, context.previousTasks);
      toast.error(err.response?.data?.message || 'Update failed');
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: tasksKey }),
  });

  const { mutate: deleteTask } = useMutation({
    mutationFn: async (id: number) =>
      axios.delete(`/tasks/${id}`, { headers: { Authorization: `Bearer ${token}` } }),
    onMutate: async (id: number) => {
      await queryClient.cancelQueries({ queryKey: tasksKey });
      const previousTasks = queryClient.getQueryData<Task[]>(tasksKey);
      queryClient.setQueryData<Task[]>(tasksKey, old => old?.filter(t => t.id !== id));
      return { previousTasks };
    },
    onError: (_err, _id, context: any) => {
      if (context?.previousTasks) queryClient.setQueryData(tasksKey, context.previousTasks);
      toast.error('Delete failed');
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: tasksKey }),
  });

  const handleCreateTask = () => {
    if (!newTask.trim()) return;
    createTask({ title: newTask.trim() });
  };

  const handleInlineEdit = (task: Task, field: keyof Task, value: any) => {
    if (field !== 'title' && field !== 'status') return;
    updateTask({ id: task.id, version: task.version, changes: { [field]: value } as any });
    };

  if (!mounted) return null;
  if (!token) return <div>Redirecting...</div>;

  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
        <h1 className="text-2xl font-bold">Tasks</h1>
        <div className="flex gap-2 items-center">
          <Select value={filter} onChange={e => setFilter(e.target.value)} aria-label="Filter by status" className="w-44">
            <option value="">All statuses</option>
            {statusOptions.map(s => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </Select>
          <Button variant="secondary" onClick={() => refetch()}>Refresh</Button>
        </div>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Create a new task</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-2">
            <Input
              placeholder="Task title"
              value={newTask}
              onChange={e => setNewTask(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handleCreateTask} disabled={creatingTask}>
              {creatingTask ? 'Adding...' : 'Add task'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {tasksLoading && (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-border bg-card p-4 animate-pulse">
              <div className="h-4 w-48 bg-muted rounded" />
            </div>
          ))}
        </div>
      )}

      {isError && (
        <div className="text-destructive bg-destructive/10 border border-destructive/30 rounded-lg p-3 mb-4">Failed to load tasks.</div>
      )}

      {!tasksLoading && !isError && (
        <ul className="space-y-2">
          {filteredTasks.map(task => (
            <li key={task.id} className="rounded-2xl border border-border bg-card p-3 flex flex-col md:flex-row md:items-center gap-3">
              <Input
                value={String((task as any).title ?? (task as any).name ?? '')}
                onChange={e => handleInlineEdit(task, 'title', e.target.value)}
                className="md:flex-1 min-w-[200px]"
                placeholder="Untitled task"
                aria-label="Task title"
              />
              <Select
                value={task.status}
                onChange={e => handleInlineEdit(task, 'status', e.target.value)}
                className="w-44"
                aria-label="Task status"
              >
                {statusOptions.map(s => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </Select>
              {role === 'admin' && (
                <Input
                  type="number"
                  placeholder="Assignee ID"
                  value={task.assigneeId ?? ''}
                  onChange={e => {
                    const val = e.target.value;
                    const parsed = val === '' ? undefined : parseInt(val, 10);
                    updateTask({ id: task.id, version: task.version, changes: { assigneeId: parsed } });
                  }}
                  className="w-32"
                />
              )}
              <Button variant="danger" onClick={() => deleteTask(task.id)}>Delete</Button>
            </li>
          ))}
          {filteredTasks.length === 0 && (
            <li className="text-muted-foreground text-sm">No tasks found for the selected filter.</li>
          )}
        </ul>
      )}
    </Layout>
  );
}
