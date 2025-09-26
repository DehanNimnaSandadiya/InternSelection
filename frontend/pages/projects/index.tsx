import { useAuth } from '../../context/AuthContext';
import { useQuery, useMutation } from '@tanstack/react-query';
import axios from '../../api/axios';
import { useRouter } from 'next/router';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Layout from '../../components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';

export default function Projects() {
  const { token, role } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  const { data: projects = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['projects'],
    queryFn: async () => (await axios.get('/projects')).data,
    enabled: !!token,
  });

  const { mutate: createProject, isPending: creating } = useMutation({
    mutationFn: async () => axios.post('/projects', { name, description }),
    onSuccess: () => {
      setName('');
      setDescription('');
      refetch();
      toast.success('Project created');
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || 'Create failed');
    },
  });

  useEffect(() => {
    if (mounted && !token) router.replace('/login');
  }, [token, router, mounted]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter((p: any) =>
      (p.name || '').toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q)
    );
  }, [projects, query]);

  if (!mounted) return null;
  if (!token) return <div>Redirecting...</div>;

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Projects</h1>
        <div className="flex gap-2">
          <Input placeholder="Search projects" value={query} onChange={e => setQuery(e.target.value)} className="w-64" />
          <Button variant="secondary" onClick={() => refetch()}>Refresh</Button>
        </div>
      </div>

      {role === 'admin' && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Create a new project</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-3 gap-3">
              <Input
                placeholder="Project name"
                value={name}
                onChange={e => setName(e.target.value)}
              />
              <Input
                placeholder="Description (optional)"
                value={description}
                onChange={e => setDescription(e.target.value)}
              />
              <Button
                onClick={() => {
                  if (!name.trim()) return toast.error('Name is required');
                  createProject();
                }}
                disabled={creating}
              >
                {creating ? 'Creating...' : 'Create project'}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {isLoading && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-border bg-card p-6 animate-pulse">
              <div className="h-5 w-32 bg-muted rounded mb-3" />
              <div className="h-4 w-48 bg-muted/60 rounded" />
            </div>
          ))}
        </div>
      )}

      {isError && (
        <div className="text-destructive bg-destructive/10 border border-destructive/30 rounded-lg p-3 mb-4">Failed to load projects.</div>
      )}

      {!isLoading && !isError && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p: any) => (
            <Link key={p.id} href={`/projects/${p.id}`}>
              <Card className="cursor-pointer hover:shadow-xl hover:shadow-primary/5 transition-all">
                <CardHeader>
                  <CardTitle>{p.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{p.description || 'No description'}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </Layout>
  );
}
