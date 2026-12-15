'use client';

import Link from 'next/link';
import {
  BadgeCheck,
  BookA,
  ChevronsUpDown,
  Home,
  LogOut,
  NotebookPen,
  Paperclip
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar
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
import { UserAvatar } from '../features/user/UserAvatar';
import { cn } from '@/lib/utils';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function AppSideBar() {
  const pathname = usePathname();
  const { handleLogout } = useHandleLogout();
  const { data: userInfo } = useGetUserInfo();
  const { setOpenMobile, isMobile } = useSidebar();

  useEffect(() => {
    if (isMobile) {
      setOpenMobile(false);
    }
  }, [pathname, isMobile, setOpenMobile]);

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
          className="font-myeonjo text-lg font-extrabold group-data-[collapsible=icon]:hidden"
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
              <Home className="text-ink" />
              <span>홈</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton render={<Link href={'/documents'} />}>
              <Paperclip className="text-ink" />
              <span>저장한 파일</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton render={<Link href={'/notes'} />}>
              <NotebookPen className="text-ink" />
              <span>노트</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton render={<Link href={'/vocab'} />}>
              <BookA className="text-ink" />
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
                  <SidebarMenuButton
                    className={cn(
                      'border-line flex h-12 cursor-pointer items-center justify-between rounded-lg border p-3',
                      // 접힘: 아바타만
                      'group-data-[collapsible=icon]:size-auto! group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:rounded-full group-data-[collapsible=icon]:border-0 group-data-[collapsible=icon]:p-1! group-data-[collapsible=icon]:hover:bg-transparent group-data-[collapsible=icon]:data-popup-open:bg-transparent'
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <UserAvatar email={userInfo.maskedEmail} />
                      <span className="truncate group-data-[collapsible=icon]:hidden">
                        {userInfo.maskedEmail}
                      </span>
                    </div>
                    <ChevronsUpDown className="text-muted shrink-0 group-data-[collapsible=icon]:hidden" />
                  </SidebarMenuButton>
                }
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
                      <BadgeCheck color="var(--color-deep)" />내 정보
                    </Link>
                  }
                />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut color="var(--color-deep)" /> 로그아웃
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
