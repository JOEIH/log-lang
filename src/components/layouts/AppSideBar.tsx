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
    <Sidebar
      collapsible="icon"
      className="border-r-line"
    >
      <SidebarHeader className="flex flex-row items-center gap-3 py-3">
        <Link
          href="/home"
          className="bg-deep text-background flex h-8 w-8 flex-none cursor-pointer items-center justify-center rounded-md font-serif"
        >
          L
        </Link>
        <Link
          href="/home"
          className="font-serif text-lg font-semibold group-data-[collapsible=icon]:hidden"
        >
          LogLang
        </Link>
      </SidebarHeader>

      <div className="px-3">
        <hr className="bg-line h-px w-full border-transparent" />
      </div>

      <SidebarContent className="items-center gap-3">
        <AddFileButton />
        <hr className="bg-line h-px w-full border-transparent" />

        <SidebarMenu className="gap-2">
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
                  <SidebarMenuButton className="group-data-[collapsible=icon]:bg-accent group-data-[collapsible=icon]:text-background group-data-[collapsible=icon]:hover:text-background flex h-12 items-center justify-between group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:hover:bg-[color-mix(in_oklch,var(--accent),var(--foreground)_5%)] group-data-[collapsible=icon]:hover:brightness-94">
                    <div className="flex items-center gap-2.5">
                      <User2 />
                      <div className="group-data-[collapsible=icon]:hidden">
                        {userInfo?.maskedEmail}
                      </div>
                    </div>
                    <ChevronsUpDown className="text-muted group-data-[collapsible=icon]:hidden" />
                  </SidebarMenuButton>
                }
                className="border-line cursor-pointer rounded-lg border p-3 group-data-[collapsible=icon]:rounded-full"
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
