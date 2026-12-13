import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.tsx';
import { Badge } from '@/components/ui/badge.tsx';
import { Button } from '@/components/ui/button.tsx';
import { getPaginatedUsers } from '@/api/admin-api.ts';
import { UserRole, type UserMeResponse } from '@/types/auth.ts';
import type { PageResponse } from '@/types/page.ts';

const PAGE_SIZE = 10;

export default function UserTable() {
  const [page, setPage] = useState(0);
  const [data, setData] = useState<PageResponse<UserMeResponse> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    getPaginatedUsers(page, PAGE_SIZE)
      .then(result => {
        if (!cancelled) {
          setData(result);
          setError(null);
        }
      })
      .catch(err => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load users');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [page]);

  const changePage = (next: number) => {
    setLoading(true);
    setPage(next);
  };

  const getName = (user: UserMeResponse) => [user.firstName, user.lastName].filter(Boolean).join(' ') || '—';

  return <Card>
    <CardHeader>
      <CardTitle>Users</CardTitle>
      { data && <Badge>{ data.totalElements } total</Badge> }
    </CardHeader>
    <CardContent className="overflow-x-auto p-0">
      { error && <div className="px-5 py-8 text-center text-sm text-rose-300">{ error }</div> }
      { !error && loading && !data && <div className="px-5 py-8 text-center text-sm text-slate-500">Loading users...</div> }
      { !error && data && <table className="w-full text-left text-[13px]">
        <thead className="border-y border-white/[0.07] text-[11px] uppercase tracking-wider text-slate-500">
        <tr>
          <th className="px-5 py-3 font-medium">Name</th>
          <th className="px-5 py-3 font-medium">Username</th>
          <th className="px-5 py-3 font-medium">Email</th>
          <th className="px-5 py-3 font-medium">Role</th>
        </tr>
        </thead>
        <tbody className={ loading ? 'opacity-50' : '' }>
        { data.content.length === 0 && <tr>
          <td colSpan={ 4 } className="px-5 py-8 text-center text-slate-500">No users found.</td>
        </tr> }
        { data.content.map(user => <tr key={ user.id } className="border-b border-white/[0.05] hover:bg-white/[0.03]">
          <td className="px-5 py-3 font-medium text-slate-200">{ getName(user) }</td>
          <td className="px-5 py-3 text-slate-400">{ user.username }</td>
          <td className="px-5 py-3 text-slate-400">{ user.email }</td>
          <td className="px-5 py-3">
            <Badge className={ user.role === UserRole.ADMIN ? '' : 'border-white/10 bg-white/[0.04] text-slate-300' }>{ user.role }</Badge>
          </td>
        </tr>) }
        </tbody>
      </table> }
    </CardContent>
    { data && <div className="flex items-center justify-between border-t border-white/[0.07] px-5 py-3 text-xs text-slate-500">
      <span>Page { data.number + 1 } of { Math.max(data.totalPages, 1) }</span>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" disabled={ data.first || loading } onClick={ () => changePage(page - 1) }><ChevronLeft
          size={ 14 }/> Previous</Button>
        <Button variant="outline" size="sm" disabled={ data.last || loading } onClick={ () => changePage(page + 1) }>Next <ChevronRight
          size={ 14 }/></Button>
      </div>
    </div> }
  </Card>;
}