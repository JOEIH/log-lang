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
  SidebarMenuItem,
  SidebarTrigger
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
    <Sidebar
      collapsible="icon"
      className="border-r-line"
    >
      <SidebarHeader className="flex flex-row items-center justify-between gap-2 px-2.5 py-4">
        <SidebarTrigger className="text-muted cursor-pointer" />
      </SidebarHeader>

      <SidebarContent className="gap-4 p-2">
        <AddFileButton />

        <SidebarMenu className="gap-1">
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
      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <SidebarMenuButton className="flex h-12 items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <User2 />
                      <div className="group-data-[collapsible=icon]:hidden">
                        {userInfo?.maskedEmail}
                      </div>
                    </div>
                    <ChevronsUpDown className="text-muted group-data-[collapsible=icon]:hidden" />
                  </SidebarMenuButton>
                }
                className="border-line cursor-pointer rounded-lg border p-3"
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
