
import { Suspense } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import { getMsgs } from "@/database/contact";
import { msgsColumn } from "./components/msg-column";
import MsgsTable from "@/components/reusable-table";

const page = async (props: {
  searchParams: Promise<{ content?: string }>;
  params: Promise<{ lang: string }>;
}) => {
  const { lang } = await props.params;
  const searchParams = await props.searchParams;
  const msgs = await getMsgs(searchParams.content);

  return (
    <main>
      <Breadcrumb className="my-2" dir="rtl">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href={`/${lang}`}>الرئيسية</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>

          <BreadcrumbSeparator />

          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href={`/${lang}/dashboard`}>
                لوحة التحكم
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>

          <BreadcrumbSeparator />

          <BreadcrumbItem>
            <BreadcrumbPage>طلبات المراسلة</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="my-4 md:container">
        <Suspense fallback={"جاري التحميل"}>
          <MsgsTable
            searchPlaceholder="البحث بالمحتوى"
            data={msgs}
            columns={msgsColumn}
            searchQuery="content"
          />
        </Suspense>
      </div>
    </main>
  );
};

export default page;
