'use client';

import Link from 'next/link';
import { BookA, Home, NotebookPen, Paperclip, Plus, User2 } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem
} from '../ui/sidebar';
import AddFileButton from '../features/file/AddFileButton';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '../ui/dropdown-menu';
import { useHandleLogout } from '@/hooks/auth/useHandleLogout';

export default function AppSideBar() {
  const { handleLogout } = useHandleLogout();

  return (
    <Sidebar>
      <SidebarHeader className="px-4 pt-12">
        <AddFileButton />
      </SidebarHeader>
      <SidebarContent className="px-4 py-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton render={<Link href={'/home'} />}>
              <Home />
              <span>홈</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton render={<Link href={'/documents'} />}>
              <Paperclip />
              <span>저장한 파일</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton render={<Link href={'/notes'} />}>
              <NotebookPen />
              <span>노트</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton render={<Link href={'/vocab'} />}>
              <BookA />
              <span>단어장</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <User2 /> Username
            </SidebarMenuButton>

            <DropdownMenu>
              <DropdownMenuTrigger render={<SidebarMenuAction />}>
                <Plus />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem render={<Link href={'/user'} />}>
                  내 정보
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  로그아웃
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
