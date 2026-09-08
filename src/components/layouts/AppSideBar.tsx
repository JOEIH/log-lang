'use client';

import Link from 'next/link';
import {
  BadgeCheck,
  BookA,
  ChevronsUpDown,
  Home,
  LogOut,
  NotebookPen,
  Paperclip,
  User2
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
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
import { useGetUserInfo } from '@/hooks/user/useGetUserInfo';

export default function AppSideBar() {
  const { handleLogout } = useHandleLogout();
  const { data: userInfo } = useGetUserInfo();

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

      {/* 유저 버튼 */}
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <SidebarMenuButton className="flex h-12 justify-between">
                    <div className="flex items-center gap-2.5">
                      <User2 /> {userInfo?.maskedEmail}
                    </div>

                    <ChevronsUpDown />
                  </SidebarMenuButton>
                }
                className="cursor-pointer"
              />

              {/* 메뉴 버튼 */}
              <DropdownMenuContent
                side="right"
                className="w-40"
              >
                <DropdownMenuItem
                  render={
                    <Link
                      href={'/user'}
                      className="flex items-center"
                    >
                      <BadgeCheck color="black" />내 정보
                    </Link>
                  }
                />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut color="black" /> 로그아웃
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
