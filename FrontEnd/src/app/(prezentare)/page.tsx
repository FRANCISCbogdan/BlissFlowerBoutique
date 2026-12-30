import { Hero } from "@/components/hero/Hero";
import { HomeContent } from "@/components/home/HomeContent";
import { HomeNav } from "@/components/home/HomeNav";
import { OrderLink } from "@/components/home/OrderLink";
import { StickyOrder } from "@/components/home/StickyOrder";
import { PushBack } from "@/components/push-back/PushBack";
import { ShopHeader } from "@/components/shop/ShopHeader";
import { ShopTabBar } from "@/components/shop/ShopTabBar";

export default function Home() {
  return (
    <PushBack hero={<Hero />}>
      <HomeNav header={<ShopHeader tone="light" />} tabBar={<ShopTabBar />} />
      <HomeContent />
      <StickyOrder>
        <OrderLink />
      </StickyOrder>
    </PushBack>
  );
}
