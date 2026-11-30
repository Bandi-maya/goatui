"use client";

import { GALLERY_DEMOS } from "./gallery-demos";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Field,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  GlassPanel,
  GlassButton,
  Combobox,
  MultiCombobox,
  ChipInput,
  SmartDateInput,
  MentionTextarea,
  SearchSelect,
  StepperSelect,
  WheelSelect,
  SplitButton,
  CardCarouselSelect,
  FanSelect,
  StopSlider,
  ProgressRing,
  CheckList,
  CheckboxMatrix,
  CheckboxOptionGroup,
  ScrollToAgree,
  SeatGrid,
  SwipeCheckRow,
  DotMatrixCheckbox,
  DrawnCheckbox,
  CheckboxCard,
  ChipCheckGroup,
  SegmentedControl,
  SlideToConfirm,
  SpringSwitch,
  Skeleton,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Toaster,
  Toggle,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  toast,
} from "@goatui/react";

import { BUTTON_DEMOS } from "./demos-buttons";
import { GALLERY_DEMOS_A } from "./gallery-demos-a";

import { GALLERY_DEMOS as GALLERY_DEMOS_MMT } from "./demos-gallery-menus-modals-tabs";

import { GALLERY_DEMOS_B } from "./gallery-demos-b";
import { GALLERY_DEMOS_C } from "./gallery-demos-c";
import { ACCORDION_DEMOS } from "./accordion-demos";
import { INPUT_DEMOS } from "./demos-inputs";
import { GALLERY_DEMOS_D } from "./gallery-demos-d";
import { MESSAGING_DEMOS } from "./messaging-demos";
import { NAV_DEMOS } from "./demos-navigation";
import { LOADER_DEMOS, PROGRESS_DEMOS } from "./loaders-demos";
import { MOTION_DEMOS } from "./demos-motion";
import { POPOVER_DEMOS } from "./popover-demos";

import { TAGS_DEMOS, BADGES_DEMOS, CHARTS_DEMOS } from "./loaders-demos";
import { NAVBAR_DEMOS } from "./demos-navbars";
import { FEED_DEMOS } from "./demos-feeds";
import { GLASS_DEMOS } from "./glass-demos";
import { GLASS_NAV_DEMOS } from "./glass-nav-demos";
import { GLASS_NAV2_DEMOS } from "./glass-nav2-demos";
import { GLASS_FAMILY_DEMOS } from "./demos-glass";
import { DATA_DEMOS, EDITOR_DEMOS } from "./loaders-demos";
import { GALLERY_DEMOS_CAL } from "./gallery-demos-cal";
import { GALLERY_DEMOS_CHARTS } from "./gallery-demos-charts";
import { GALLERY_DEMOS_MEDIA_PLANNER } from "./gallery-demos-media-planner";
import { GALLERY_DEMOS_TRACKER_LISTS } from "./gallery-demos-tracker-lists";
import { GLASS_OVER_DEMOS } from "./glass-over-demos";
import { GLASS_MORE_DEMOS } from "./demos-glass2";
import { useState } from "react";
import { WIDGET_DEMOS } from "./demos-widgets";
import { GLASS_LAYOUT_DEMOS } from "./glass-layout-demos";
import { ALERT_DEMOS } from "./loaders-demos";
import { GLASS_SHOWCASE_DEMOS } from "./glass-showcase-demos";
import { EDU_DEMOS } from "./demos-edu";
import { THEMING_DEMOS } from "./glass-theming-demos";
import { CHART5_DEMOS } from "./loaders-demos";
import { GAMING_DEMOS } from "./demos-gaming";
import { DEVELOPER_DEMOS } from "./glass-developer-demos";
import { MAIL_DEMOS } from "./loaders-demos";
import { MUSIC_DEMOS } from "./demos-music";
import { SPORTS_DEMOS } from "./demos-sports";
import { DOCUMENTS_DEMOS } from "./glass-documents-demos";
import { CRM_DEMOS } from "./loaders-demos";
import { WELLNESS_DEMOS } from "./demos-wellness";
import { STATUS_DEMOS } from "./glass-status-demos";
import { MARKETING_DEMOS } from "./loaders-demos";
import { DESKTOP_DEMOS } from "./desktop-demos";
import { GALLERY_DEMOS_ACCOUNT_BILLING } from "./gallery-demos-account-billing";
import { GALLERY_DEMOS_ADMIN_DATA } from "./gallery-demos-admin-data";
import { GALLERY_DEMOS_CHAT_SUPPORT } from "./gallery-demos-chat-support";
import { GALLERY_DEMOS_E } from "./gallery-demos-e";
import { GALLERY_DEMOS_F } from "./gallery-demos-f";
import { GALLERY_DEMOS_G } from "./gallery-demos-g";
import { GALLERY_DEMOS_H } from "./gallery-demos-h";
import { GALLERY_DEMOS_TEAM_COLLAB } from "./gallery-demos-team-collab";
import { MOBILE_DEMOS } from "./mobile-demos";
import { MOBILE2_DEMOS } from "./mobile2-demos";
import { LEGAL_DEMOS } from "./glass-legal-demos";
import { KIDS_DEMOS } from "./demos-kids";
import { SCHOOL_DEMOS } from "./loaders-demos";
import { WORKFORCE_DEMOS } from "./glass-workforce-demos";
import { PRODUCT_DEMOS } from "./demos-product";
import { CREATOR_DEMOS } from "./loaders-demos";
import { PROCUREMENT_DEMOS } from "./glass-procurement-demos";
import { CHAT_DEMOS } from "./demos-chat";
import { HIRING_DEMOS } from "./glass-hiring-demos";
import { ADMIN_DEMOS } from "./demos-admin";
import { EVENTS_DEMOS } from "./glass-events-demos";
import { PODCAST_DEMOS } from "./demos-podcast";
import { ANALYTICS_BUILDER_DEMOS } from "./loaders-demos";
import { COLLAB_DEMOS } from "./loaders-demos";
import { ECO_DEMOS } from "./glass-eco-demos";
import { RETURNS_DEMOS } from "./loaders-demos";
import { FORUM_DEMOS } from "./demos-forum";
import { CALENDAR_DEMOS } from "./calendar-demos";
import { DATAVIZ_DEMOS } from "./dataviz-demos";
import { GALLERY_DEMOS_BOOKING_APPOINTMENTS } from "./gallery-demos-booking-appointments";
import { GALLERY_DEMOS_CHECKOUT_PAYMENT } from "./gallery-demos-checkout-payment";
import { GALLERY_DEMOS_HOME_SERVICES } from "./gallery-demos-home-services";
import { GALLERY_DEMOS_I } from "./gallery-demos-i";
import { GALLERY_DEMOS_J } from "./gallery-demos-j";
import { GALLERY_DEMOS_L } from "./gallery-demos-l";
import { GALLERY_DEMOS_M } from "./gallery-demos-m";
import { GALLERY_DEMOS_MARKETPLACE_SELLER } from "./gallery-demos-marketplace-seller";
import { GALLERY_DEMOS_N } from "./gallery-demos-n";
import { GALLERY_DEMOS_O } from "./gallery-demos-o";
import { GALLERY_DEMOS_SEARCH_FILTERING } from "./gallery-demos-search-filtering";
import { GALLERY_DEMOS_SOCIAL_FEED_EXTRAS } from "./gallery-demos-social-feed-extras";
import { GALLERY_DEMOS_SUBSCRIPTION_BILLING } from "./gallery-demos-subscription-billing";
import { GALLERY_DEMOS_WISHLIST_SAVED } from "./gallery-demos-wishlist-saved";
import { INBOX_DEMOS } from "./inbox-demos";
import { SURVEY_DEMOS } from "./survey-demos";
import { TABLES_DEMOS } from "./tables-demos";
import { GLASS_KIT_DEMOS } from "./demos-glass3";
import { TYPOGRAPHY_DEMOS } from "./demos-typography";
import { UTILITY_DEMOS } from "./demos-utility";
import { HOOKS_DEMOS } from "./demos-hooks";
import { FORM_HELPER_DEMOS } from "./demos-forms";
import { FITNESS_DEMOS } from "./demos-fitness";
import { SLEEP_DEMOS } from "./demos-sleep";
import { NUTRITION_DEMOS } from "./demos-nutrition";
import { JOURNAL_DEMOS } from "./demos-journal";
import { GARDEN_DEMOS } from "./demos-garden";
import { OFFICE_DEMOS } from "./demos-office";
import { ENERGY_DEMOS } from "./demos-energy";
import { COOKING_DEMOS } from "./demos-cooking";
import { AUCTION_DEMOS } from "./demos-auction";
import { PHONE_DEMOS } from "./demos-phone";
import { MAPS_DEMOS } from "./demos-maps";
import { FILES_DEMOS } from "./demos-files";
import { LANGUAGE_DEMOS } from "./demos-language";
import { KITCHEN_DEMOS } from "./demos-kitchen";
import { INTERVIEW_DEMOS } from "./demos-interview";
import { COURSE_DEMOS } from "./demos-course";
import { CAFE_DEMOS } from "./demos-cafe";
import { BAKERY_DEMOS } from "./demos-bakery";
import { MARKET_DEMOS } from "./demos-market";
import { WEDDING_DEMOS } from "./demos-wedding";
import { KIDSPARTY_DEMOS } from "./demos-kidsparty";
import { PRACTICE_DEMOS } from "./demos-practice";
import { HOSPITAL_DEMOS } from "./demos-hospital";
import { PHARMACY_DEMOS } from "./demos-pharmacy";
import { CAMPING_DEMOS } from "./demos-camping";
import { SHOOT_DEMOS } from "./demos-shoot";
import { DONOR_DEMOS } from "./demos-donor";
import { APIARY_DEMOS } from "./demos-apiary";
import { ANGLING_DEMOS } from "./demos-angling";
import { KAYAK_DEMOS } from "./demos-kayak";
import { TAILOR_DEMOS } from "./demos-tailor";
import { LOCKSMITH_DEMOS } from "./demos-locksmith";
import { LAUNDRY_DEMOS } from "./demos-laundry";
import { FURNITURE_DEMOS } from "./demos-furniture";
import { CINEMA_DEMOS } from "./demos-cinema";
import { BOWLING_DEMOS } from "./demos-bowling";
import { FERRY_DEMOS } from "./demos-ferry";
import { TRAIN_DEMOS } from "./demos-train";
import { LOSTPROPERTY_DEMOS } from "./demos-lostproperty";
import { HOSTEL_DEMOS } from "./demos-hostel";
import { TOUR_DEMOS } from "./demos-tour";
import { WALK_DEMOS } from "./demos-walk";
import { DIVE_DEMOS } from "./demos-dive";
import { FERRYBOOK_DEMOS } from "./demos-ferrybooking";
import { COOKCLASS_DEMOS } from "./demos-cookclass";
import { PRINTSHOP_DEMOS } from "./demos-printshop";
import { HEARING_DEMOS } from "./demos-hearing";
import { OPTIC_DEMOS } from "./demos-optic";
import { RANGE_DEMOS } from "./demos-range";
import { STUDIO_DEMOS } from "./demos-studio";
import { KILN_DEMOS } from "./demos-kiln";
import { ARROW_DEMOS } from "./demos-arrow";
import { HANGAR_DEMOS } from "./demos-hangar";
import { PLAY_DEMOS } from "./demos-play";
import { MOLAR_DEMOS } from "./demos-molar";
import { FADE_DEMOS } from "./demos-fade";
import { SPIN_DEMOS } from "./demos-spin";
import { CRUMB_DEMOS } from "./demos-crumb";
import { BEACON_DEMOS } from "./demos-beacon";
import { TENT_DEMOS } from "./demos-tent";
import { TICK_DEMOS } from "./demos-tickwork";
import { SKEIN_DEMOS } from "./demos-skein";
import { GARLAND_DEMOS } from "./demos-garland";
import { SCREENFIX_DEMOS } from "./demos-screenfix";
import { BARRE_DEMOS } from "./demos-barre";
import { LENSBENCH_DEMOS } from "./demos-lensbench";
import { INKDESK_DEMOS } from "./demos-inkdesk";
import { MOULDLINE_DEMOS } from "./demos-mouldline";
import { DISPATCHBIKE_DEMOS } from "./demos-dispatchbike";
import { DAYCAMP_DEMOS } from "./demos-daycamp";
import { PRODUCELINE_DEMOS } from "./demos-produceline";
import { CRATEFLIP_DEMOS } from "./demos-crateflip";
import { TRUESTAND_DEMOS } from "./demos-truestand";
import { FISHTANK_DEMOS } from "./demos-fishtank";
import { SEWFIX_DEMOS } from "./demos-sewfix";
import { DOORCALL_DEMOS } from "./demos-doorcall";
import { POTTINGBENCH_DEMOS } from "./demos-pottingbench";
import { BIKEHIRE_DEMOS } from "./demos-bikehire";
import { PADDLELAUNCH_DEMOS } from "./demos-paddlelaunch";
import { PICKUPHATCH_DEMOS } from "./demos-pickuphatch";
import { NOTARYDESK_DEMOS } from "./demos-notarydesk";
import { RINKHIRE_DEMOS } from "./demos-rinkhire";
import { HALLBOOKING_DEMOS } from "./demos-hallbooking";
import { GOLFSTARTER_DEMOS } from "./demos-golfstarter";
import { NURSERYDESK_DEMOS } from "./demos-nurserydesk";
import { ORIENTEER_DEMOS } from "./demos-orienteer";
import { SLIPWAY_DEMOS } from "./demos-slipway";
import { ICERINK_DEMOS } from "./demos-icerink";
import { FUNGIFARM_DEMOS } from "./demos-fungifarm";
import { SALVAGEYARD_DEMOS } from "./demos-salvageyard";
import { STUDIOONAIR_DEMOS } from "./demos-studioonair";
import { CRICKETPAVILION_DEMOS } from "./demos-cricketpavilion";
import { KILNROOM_DEMOS } from "./demos-kilnroom";
import { HATSHOP_DEMOS } from "./demos-hatshop";
import { CANDLEMAKER_DEMOS } from "./demos-candlemaker";
import { GARAGEDOOR_DEMOS } from "./demos-garagedoor";
import { TUCKSHOP_DEMOS } from "./demos-tuckshop";
import { KEYKIOSK_DEMOS } from "./demos-keykiosk";
import { BAKERYCOUNTER_DEMOS } from "./demos-bakerycounter";
import { PAWNBROKER_DEMOS } from "./demos-pawnbroker";
import { HAIRDRESSER_DEMOS } from "./demos-hairdresser";
import { PESTCONTROL_DEMOS } from "./demos-pestcontrol";
import { PHOTOBOOTH_DEMOS } from "./demos-photobooth";
import { PIERCING_DEMOS } from "./demos-piercing";
import { BOULDERGYM_DEMOS } from "./demos-bouldergym";
import { TYPEWRITERREPAIR_DEMOS } from "./demos-typewriterrepair";
import { KNITCIRCLE_DEMOS } from "./demos-knitcircle";
import { AQUARIUMSHOP_DEMOS } from "./demos-aquariumshop";
import { VINYLSHOP_DEMOS } from "./demos-vinylshop";
import { SADDLERY_DEMOS } from "./demos-saddlery";
import { HONEYSHOP_DEMOS } from "./demos-honeyshop";
import { ROPEWALK_DEMOS } from "./demos-ropewalk";
import { POTTERYSHOP_DEMOS } from "./demos-potteryshop";
import { MAPSHOP_DEMOS } from "./demos-mapshop";
import { KITESHOP_DEMOS } from "./demos-kiteshop";
import { PAWPRINT_DEMOS } from "./demos-pawprint";
import { TOLLHOUSE_DEMOS } from "./demos-tollhouse";
import { WHEELWRIGHT_DEMOS } from "./demos-wheelwright";
import { SMOKEHOUSE_DEMOS } from "./demos-smokehouse";
import { BOOKMENDER_DEMOS } from "./demos-bookmender";
import { PHARMACYHATCH_DEMOS } from "./demos-pharmacyhatch";
import { LOCKKEEPER_DEMOS } from "./demos-lockkeeper";
import { CHIMNEYSWEEP_DEMOS } from "./demos-chimneysweep";
import { WEATHERBOARD_DEMOS } from "./demos-weatherboard";
import { TAILORSHOP_DEMOS } from "./demos-tailorshop";
import { COBBLERBENCH_DEMOS } from "./demos-cobblerbench";
import { GLASSHOUSE_DEMOS } from "./demos-glasshouse";
import { BOOKPLATE_DEMOS } from "./demos-bookplate";
import { BASKETRY_DEMOS } from "./demos-basketry";
import { CREATOR_DEMOS as COURSE_CREATOR_DEMOS } from "./demos-course-creator";
import { MAPS_DEMOS_EXTRA3 } from "./demos-maps-extra3";
import { MUSIC_DEMOS_EXTRA3 } from "./demos-music-extra3";
import { DND_DEMOS } from "./demos-dnd"; // Worker A (Drag and drop)
import { MAPS_DEMOS } from "./demos-maps"; // Worker A (Maps and location)
import { CHART_UI_DEMOS } from "./demos-charts"; // Worker A (Chart interaction)
import { LAYOUT_DEMOS } from "./demos-layout"; // Worker A (Layout primitives)
import { A11Y_DEMOS } from "./demos-a11y"; // Worker A (Accessibility)
const DEMOS: Record<string, () => React.ReactElement> = {
  button: () => (
    <div className="flex flex-wrap gap-2">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="gradient">Gradient</Button>
      <Button loading>Saving</Button>
    </div>
  ),
  input: () => (
    <div className="grid max-w-sm gap-3">
      <Input placeholder="Email" />
      <Input hasError placeholder="Invalid input" />
    </div>
  ),
  textarea: () => <Textarea className="max-w-sm" placeholder="Tell us more" />,
  label: () => (
    <div className="grid max-w-sm gap-1.5">
      <Label htmlFor="demo-email">Email</Label>
      <Input id="demo-email" placeholder="you@example.com" />
    </div>
  ),
  checkbox: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="demo-terms" defaultChecked />
      <Label htmlFor="demo-terms">Accept the terms</Label>
    </div>
  ),
  switch: () => (
    <div className="flex items-center gap-2">
      <Switch id="demo-notify" defaultChecked />
      <Label htmlFor="demo-notify">Notifications</Label>
    </div>
  ),
  "radio-group": () => (
    <RadioGroup defaultValue="pro" className="max-w-sm">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="free" id="demo-free" />
        <Label htmlFor="demo-free">Free</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="pro" id="demo-pro" />
        <Label htmlFor="demo-pro">Pro</Label>
      </div>
    </RadioGroup>
  ),
  select: () => (
    <Select defaultValue="dark">
      <SelectTrigger className="max-w-xs" aria-label="Theme">
        <SelectValue placeholder="Theme" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="light">Light</SelectItem>
        <SelectItem value="dark">Dark</SelectItem>
        <SelectItem value="neon">Cyber Neon</SelectItem>
      </SelectContent>
    </Select>
  ),
  toggle: () => (
    <div className="flex gap-2">
      <Toggle aria-label="Bold">B</Toggle>
      <Toggle variant="outline" aria-label="Italic">
        I
      </Toggle>
    </div>
  ),
  field: () => (
    <div className="grid max-w-sm gap-4">
      <Field label="Email" htmlFor="demo-field-email" description="We never share it." required>
        <Input id="demo-field-email" placeholder="you@example.com" />
      </Field>
      <Field label="Invite code" htmlFor="demo-field-code" error="Invalid code">
        <Input id="demo-field-code" hasError placeholder="GOAT-0000" />
      </Field>
    </div>
  ),
  dialog: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Delete component?</DialogTitle>
        <DialogDescription>This cannot be undone.</DialogDescription>
        <div className="flex justify-end gap-2">
          <Button variant="destructive" size="sm">
            Delete
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  ),
  popover: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent>
        <p className="text-xs">Small anchored content lives here.</p>
      </PopoverContent>
    </Popover>
  ),
  tooltip: () => (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover me</Button>
        </TooltipTrigger>
        <TooltipContent>Helpful hint</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
  "dropdown-menu": () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onSelect={() => toast("Duplicated")}>Duplicate</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => toast("Archived")}>Archive</DropdownMenuItem>
        <DropdownMenuItem disabled>Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  tabs: () => (
    <Tabs defaultValue="a" className="max-w-md">
      <TabsList>
        <TabsTrigger value="a">Account</TabsTrigger>
        <TabsTrigger value="b">Billing</TabsTrigger>
      </TabsList>
      <TabsContent value="a" className="text-xs text-muted-foreground">
        Account panel
      </TabsContent>
      <TabsContent value="b" className="text-xs text-muted-foreground">
        Billing panel
      </TabsContent>
    </Tabs>
  ),
  accordion: () => (
    <Accordion type="single" collapsible className="max-w-md">
      <AccordionItem value="one">
        <AccordionTrigger>How do themes work?</AccordionTrigger>
        <AccordionContent>Every component reads --goat-* tokens.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="two">
        <AccordionTrigger>Is it tree-shakeable?</AccordionTrigger>
        <AccordionContent>Yes, ESM with per-component exports.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  card: () => (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Deploy</CardTitle>
        <CardDescription>Static export to Vercel.</CardDescription>
      </CardHeader>
      <CardContent className="text-xs text-muted-foreground">782 pages prerendered.</CardContent>
    </Card>
  ),
  badge: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>Beta</Badge>
      <Badge variant="secondary">Stable</Badge>
      <Badge variant="destructive">Breaking</Badge>
      <Badge variant="outline">v0.1</Badge>
    </div>
  ),
  table: () => (
    <Table className="max-w-md">
      <TableHeader>
        <TableRow>
          <TableHead>Component</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Button</TableCell>
          <TableCell>Ready</TableCell>
        </TableRow>
        <TableRow data-state="selected">
          <TableCell>Select</TableCell>
          <TableCell>Ready</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
  progress: () => (
    <div className="grid max-w-md gap-3">
      <Progress value={64} aria-label="Sixty four percent" />
      <Progress aria-label="Loading" />
    </div>
  ),
  separator: () => (
    <div className="max-w-md space-y-2 text-xs text-muted-foreground">
      <p>Above</p>
      <Separator />
      <p>Below</p>
    </div>
  ),
  skeleton: () => (
    <div className="flex items-center gap-3">
      <Skeleton className="h-10 w-10 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-3 w-32" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  ),
  avatar: () => (
    <div className="flex gap-3">
      <Avatar>
        <AvatarFallback>BM</AvatarFallback>
      </Avatar>
      <Avatar className="h-8 w-8">
        <AvatarFallback>G</AvatarFallback>
      </Avatar>
    </div>
  ),
  "spring-switch": () => (
    <div className="flex items-center gap-4">
      <SpringSwitch aria-label="Classic" defaultChecked />
      <SpringSwitch aria-label="Squish" variant="squish" />
    </div>
  ),
  "slide-to-confirm": () => <SlideToConfirm />,
  "segmented-control": () => (
    <SegmentedControl
      aria-label="Vacation responder"
      defaultValue="auto"
      emphasizeLast
      options={[
        { value: "off", label: "Off" },
        { value: "auto", label: "Auto" },
        { value: "on", label: "On" },
      ]}
    />
  ),
  "drawn-checkbox": () => (
    <div className="flex items-center gap-4">
      <DrawnCheckbox aria-label="Checked" defaultChecked />
      <DrawnCheckbox aria-label="Mixed" checked="indeterminate" />
      <DrawnCheckbox aria-label="Round" shape="round" />
    </div>
  ),
  "checkbox-card": () => (
    <div className="flex max-w-md gap-3">
      <CheckboxCard title="Starter" value="Free" description="For side projects" />
      <CheckboxCard title="Pro" value="$12" description="For small teams" defaultChecked />
    </div>
  ),
  "chip-check-group": () => (
    <ChipCheckGroup aria-label="Interests" options={["Design", "Motion", "Frontend", "Research", "Writing"]} defaultValue={["Design", "Frontend"]} />
  ),
  "progress-ring": () => <ProgressRing value={3} max={5} />,
  "check-list": () => (
    <CheckList
      aria-label="Files"
      defaultValue={["1"]}
      items={["IMG_2041.jpg", "IMG_2042.jpg", "IMG_2043.jpg", "IMG_2044.jpg"].map((l, i) => ({ value: String(i + 1), label: l }))}
    />
  ),
  "checkbox-matrix": () => (
    <CheckboxMatrix aria-label="Permissions" rows={["Gallery", "Invoices", "Contracts"]} columns={["View", "Edit", "Share"]} defaultValue={{ "Gallery:View": true }} />
  ),
  "checkbox-option-group": () => (
    <CheckboxOptionGroup
      aria-label="Extras"
      className="max-w-md"
      defaultValue={["digital"]}
      options={[
        { value: "prints", label: "Prints 8x10", meta: "$12" },
        { value: "digital", label: "Digital set", meta: "$30" },
        { value: "album", label: "Album", meta: "$45" },
        { value: "retouch", label: "Retouching", meta: "$18" },
      ]}
    />
  ),
  "scroll-to-agree": () => (
    <ScrollToAgree>
      {Array.from({ length: 8 }, (_, i) => (
        <p key={i} className="pb-2">
          Clause {i + 1}. The photographer keeps the copyright and the client receives a licence for personal use.
        </p>
      ))}
    </ScrollToAgree>
  ),
  "seat-grid": () => <SeatGrid aria-label="Seats" count={20} taken={[2, 3, 9, 14]} max={3} />,
  "swipe-check-row": () => (
    <div className="grid gap-2">
      <SwipeCheckRow label="Call the venue" />
      <SwipeCheckRow label="Back up the cards" />
    </div>
  ),
  "dot-matrix-checkbox": () => <DotMatrixCheckbox label="Send me the final gallery" />,
  "search-select": () => (
    <SearchSelect
      label="Time zone"
      defaultValue="ist"
      options={[
        { value: "ist", label: "India Standard Time", hint: "UTC+5:30", group: "Asia" },
        { value: "sgt", label: "Singapore Time", hint: "UTC+8", group: "Asia" },
        { value: "cet", label: "Central European Time", hint: "UTC+1", group: "Europe" },
        { value: "pst", label: "Pacific Time", hint: "UTC-8", group: "Americas" },
      ]}
    />
  ),
  "stepper-select": () => <StepperSelect aria-label="Shoot type" options={["Portrait", "Wedding", "Event", "Product"]} defaultValue="Wedding" />,
  "wheel-select": () => <WheelSelect aria-label="Start time" options={["6:00 AM", "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM"]} defaultValue="8:00 AM" />,
  "split-button": () => (
    <div className="min-h-40">
      <Toaster />
      <SplitButton options={["Send gallery", "Send invoice", "Send contract"]} onAction={(a) => toast.success(a)} />
    </div>
  ),
  "card-carousel-select": () => (
    <CardCarouselSelect
      aria-label="Plan"
      defaultValue="studio"
      options={[
        { value: "solo", title: "Solo", description: "1 gallery" },
        { value: "studio", title: "Studio", description: "10 galleries" },
        { value: "agency", title: "Agency", description: "Unlimited" },
      ]}
    />
  ),
  "fan-select": () => <FanSelect options={["Day", "Week", "Month", "Year"]} defaultValue="Week" />,
  "stop-slider": () => <StopSlider aria-label="Status" stops={["Draft", "Review", "Approved", "Delivered"]} />,
  combobox: () => (
    <div className="min-h-64 w-full">
      <Combobox
        label="Country"
        highlight
        creatable
        options={[
          { value: "in", label: "India", group: "Asia" },
          { value: "jp", label: "Japan", group: "Asia" },
          { value: "fr", label: "France", group: "Europe" },
          { value: "de", label: "Germany", group: "Europe" },
        ]}
      />
    </div>
  ),
  "multi-combobox": () => (
    <div className="min-h-64 w-full">
      <MultiCombobox
        label="Assign"
        defaultValue={["p"]}
        options={[
          { value: "p", label: "Priya Nair", hint: "Editor" },
          { value: "s", label: "Sam Cole", hint: "Photographer" },
          { value: "a", label: "Asha Rao", hint: "Producer" },
        ]}
      />
    </div>
  ),
  "chip-input": () => <ChipInput label="To" validate={(c) => /^\S+@\S+\.\S+$/.test(c)} placeholder="name@mail.com" defaultValue={["maya@studio.in"]} />,
  "smart-date-input": () => (
    <div className="min-h-56 w-full">
      <SmartDateInput />
    </div>
  ),
  "mention-textarea": () => <div className="min-h-48 w-full"><MentionTextarea options={["priya", "pavan", "sam", "asha"]} placeholder="Type @ to mention" /></div>,
  "glass-panel": () => (
    <GlassPanel height={170}>
      <span className="text-sm font-semibold">Frosted summary</span>
    </GlassPanel>
  ),
  "glass-button": () => <GlassButton>Open the set</GlassButton>,
  toast: () => (
    <div className="flex flex-wrap gap-2">
      <Toaster />
      <Button variant="secondary" onClick={() => toast.success("Saved", { description: "Your changes are live." })}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.error("Failed", { description: "Try again." })}>
        Error
      </Button>
      <Button
        variant="ghost"
        onClick={() =>
          toast.promise(new Promise((r) => setTimeout(r, 1200)), {
            loading: "Uploading",
            success: "Upload complete",
            error: "Upload failed",
          })
        }
      >
        Promise
      </Button>
    </div>
  ),
  ...GALLERY_DEMOS,
  ...GALLERY_DEMOS_A,
  ...GALLERY_DEMOS_B,
  ...BUTTON_DEMOS,
  ...GALLERY_DEMOS_C,
  ...INPUT_DEMOS,
  ...ACCORDION_DEMOS,
  ...LOADER_DEMOS,
  ...GALLERY_DEMOS_D,
  ...MOTION_DEMOS,
  ...GALLERY_DEMOS_MMT,
  ...MESSAGING_DEMOS,
  ...NAV_DEMOS,
  ...PROGRESS_DEMOS,
  ...POPOVER_DEMOS,
  ...GLASS_FAMILY_DEMOS,
  ...FEED_DEMOS,
  ...NAVBAR_DEMOS,
  ...GALLERY_DEMOS_CAL,
  ...GALLERY_DEMOS_CHARTS,
  ...GALLERY_DEMOS_MEDIA_PLANNER,
  ...GALLERY_DEMOS_TRACKER_LISTS,
  ...GLASS_DEMOS,
  ...GLASS_NAV_DEMOS,
  ...GLASS_NAV2_DEMOS,
  ...TAGS_DEMOS,
  ...BADGES_DEMOS,
  ...CHARTS_DEMOS,
  ...DATA_DEMOS,
  ...EDITOR_DEMOS,
  ...GLASS_MORE_DEMOS,
  ...EDU_DEMOS,
  ...GAMING_DEMOS,
  ...MUSIC_DEMOS,
  ...SPORTS_DEMOS,
  ...WELLNESS_DEMOS,
  ...WIDGET_DEMOS,
  ...DESKTOP_DEMOS,
  ...GALLERY_DEMOS_ACCOUNT_BILLING,
  ...GALLERY_DEMOS_ADMIN_DATA,
  ...GALLERY_DEMOS_CHAT_SUPPORT,
  ...GALLERY_DEMOS_E,
  ...GALLERY_DEMOS_F,
  ...GALLERY_DEMOS_G,
  ...GALLERY_DEMOS_H,
  ...GALLERY_DEMOS_TEAM_COLLAB,
  ...DEVELOPER_DEMOS,
  ...DOCUMENTS_DEMOS,
  ...GLASS_LAYOUT_DEMOS,
  ...GLASS_OVER_DEMOS,
  ...GLASS_SHOWCASE_DEMOS,
  ...STATUS_DEMOS,
  ...THEMING_DEMOS,
  ...ALERT_DEMOS,
  ...CHART5_DEMOS,
  ...MAIL_DEMOS,
  ...CRM_DEMOS,
  ...MARKETING_DEMOS,
  ...MOBILE_DEMOS,
  ...MOBILE2_DEMOS,
  ...CALENDAR_DEMOS,
  ...DATAVIZ_DEMOS,
  ...ADMIN_DEMOS,
  ...CHAT_DEMOS,
  ...FORUM_DEMOS,
  ...KIDS_DEMOS,
  ...PODCAST_DEMOS,
  ...PRODUCT_DEMOS,
  ...GALLERY_DEMOS_BOOKING_APPOINTMENTS,
  ...GALLERY_DEMOS_CHECKOUT_PAYMENT,
  ...GALLERY_DEMOS_HOME_SERVICES,
  ...GALLERY_DEMOS_I,
  ...GALLERY_DEMOS_J,
  ...GALLERY_DEMOS_L,
  ...GALLERY_DEMOS_M,
  ...GALLERY_DEMOS_MARKETPLACE_SELLER,
  ...GALLERY_DEMOS_N,
  ...GALLERY_DEMOS_O,
  ...GALLERY_DEMOS_SEARCH_FILTERING,
  ...GALLERY_DEMOS_SOCIAL_FEED_EXTRAS,
  ...GALLERY_DEMOS_SUBSCRIPTION_BILLING,
  ...GALLERY_DEMOS_WISHLIST_SAVED,
  ...ECO_DEMOS,
  ...EVENTS_DEMOS,
  ...HIRING_DEMOS,
  ...LEGAL_DEMOS,
  ...PROCUREMENT_DEMOS,
  ...WORKFORCE_DEMOS,
  ...INBOX_DEMOS,
  ...SCHOOL_DEMOS,
  ...CREATOR_DEMOS,
  ...ANALYTICS_BUILDER_DEMOS,
  ...COLLAB_DEMOS,
  ...RETURNS_DEMOS,
  ...SURVEY_DEMOS,
  ...TABLES_DEMOS,
  ...GLASS_KIT_DEMOS,
  ...TYPOGRAPHY_DEMOS,
  ...UTILITY_DEMOS,
  ...HOOKS_DEMOS,
  ...FORM_HELPER_DEMOS,
  ...A11Y_DEMOS,
  ...CHART_UI_DEMOS,
  ...DND_DEMOS,
  ...LAYOUT_DEMOS,
  ...MAPS_DEMOS,
};

export function ComponentDemo({ slug }: { slug: string }) {
  const demo = DEMOS[slug] ?? SPORTS_DEMOS[slug] ?? WELLNESS_DEMOS[slug] ?? KIDS_DEMOS[slug] ?? PRODUCT_DEMOS[slug] ?? CHAT_DEMOS[slug] ?? ADMIN_DEMOS[slug] ?? PODCAST_DEMOS[slug] ?? FORUM_DEMOS[slug] ?? FITNESS_DEMOS[slug] ?? SLEEP_DEMOS[slug] ?? NUTRITION_DEMOS[slug] ?? JOURNAL_DEMOS[slug] ?? GARDEN_DEMOS[slug] ?? OFFICE_DEMOS[slug] ?? ENERGY_DEMOS[slug] ?? COOKING_DEMOS[slug] ?? AUCTION_DEMOS[slug] ?? PHONE_DEMOS[slug] ?? MAPS_DEMOS[slug] ?? FILES_DEMOS[slug] ?? LANGUAGE_DEMOS[slug] ?? KITCHEN_DEMOS[slug] ?? MUSIC_DEMOS[slug] ?? INTERVIEW_DEMOS[slug] ?? COURSE_DEMOS[slug] ?? CAFE_DEMOS[slug] ?? BAKERY_DEMOS[slug] ?? MARKET_DEMOS[slug] ?? WEDDING_DEMOS[slug] ?? KIDSPARTY_DEMOS[slug] ?? PRACTICE_DEMOS[slug] ?? CREATOR_DEMOS[slug] ?? HOSPITAL_DEMOS[slug] ?? PHARMACY_DEMOS[slug] ?? CAMPING_DEMOS[slug] ?? SHOOT_DEMOS[slug] ?? DONOR_DEMOS[slug] ?? APIARY_DEMOS[slug] ?? ANGLING_DEMOS[slug] ?? KAYAK_DEMOS[slug] ?? TAILOR_DEMOS[slug] ?? LOCKSMITH_DEMOS[slug] ?? LAUNDRY_DEMOS[slug] ?? FURNITURE_DEMOS[slug] ?? CINEMA_DEMOS[slug] ?? BOWLING_DEMOS[slug] ?? FERRY_DEMOS[slug] ?? TRAIN_DEMOS[slug] ?? LOSTPROPERTY_DEMOS[slug] ?? HOSTEL_DEMOS[slug] ?? TOUR_DEMOS[slug] ?? WALK_DEMOS[slug] ?? DIVE_DEMOS[slug] ?? FERRYBOOK_DEMOS[slug] ?? COOKCLASS_DEMOS[slug] ?? PRINTSHOP_DEMOS[slug] ?? HEARING_DEMOS[slug] ?? OPTIC_DEMOS[slug] ?? RANGE_DEMOS[slug] ?? STUDIO_DEMOS[slug] ?? KILN_DEMOS[slug] ?? ARROW_DEMOS[slug] ?? HANGAR_DEMOS[slug] ?? PLAY_DEMOS[slug] ?? MOLAR_DEMOS[slug] ?? FADE_DEMOS[slug] ?? SPIN_DEMOS[slug] ?? CRUMB_DEMOS[slug] ?? BEACON_DEMOS[slug] ?? TENT_DEMOS[slug] ?? TICK_DEMOS[slug] ?? SKEIN_DEMOS[slug] ?? GARLAND_DEMOS[slug] ?? SCREENFIX_DEMOS[slug] ?? BARRE_DEMOS[slug] ?? LENSBENCH_DEMOS[slug] ?? INKDESK_DEMOS[slug] ?? MOULDLINE_DEMOS[slug] ?? DISPATCHBIKE_DEMOS[slug] ?? DAYCAMP_DEMOS[slug] ?? PRODUCELINE_DEMOS[slug] ?? CRATEFLIP_DEMOS[slug] ?? TRUESTAND_DEMOS[slug] ?? FISHTANK_DEMOS[slug] ?? SEWFIX_DEMOS[slug] ?? DOORCALL_DEMOS[slug] ?? POTTINGBENCH_DEMOS[slug] ?? BIKEHIRE_DEMOS[slug] ?? PADDLELAUNCH_DEMOS[slug] ?? PICKUPHATCH_DEMOS[slug] ?? NOTARYDESK_DEMOS[slug] ?? RINKHIRE_DEMOS[slug] ?? HALLBOOKING_DEMOS[slug] ?? GOLFSTARTER_DEMOS[slug] ?? NURSERYDESK_DEMOS[slug] ?? ORIENTEER_DEMOS[slug] ?? SLIPWAY_DEMOS[slug] ?? ICERINK_DEMOS[slug] ?? FUNGIFARM_DEMOS[slug] ?? SALVAGEYARD_DEMOS[slug] ?? STUDIOONAIR_DEMOS[slug] ?? CRICKETPAVILION_DEMOS[slug] ?? KILNROOM_DEMOS[slug] ?? HATSHOP_DEMOS[slug] ?? CANDLEMAKER_DEMOS[slug] ?? GARAGEDOOR_DEMOS[slug] ?? TUCKSHOP_DEMOS[slug] ?? KEYKIOSK_DEMOS[slug] ?? BAKERYCOUNTER_DEMOS[slug] ?? PAWNBROKER_DEMOS[slug] ?? HAIRDRESSER_DEMOS[slug] ?? PESTCONTROL_DEMOS[slug] ?? PHOTOBOOTH_DEMOS[slug] ?? PIERCING_DEMOS[slug] ?? BOULDERGYM_DEMOS[slug] ?? TYPEWRITERREPAIR_DEMOS[slug] ?? KNITCIRCLE_DEMOS[slug] ?? AQUARIUMSHOP_DEMOS[slug] ?? VINYLSHOP_DEMOS[slug] ?? SADDLERY_DEMOS[slug] ?? HONEYSHOP_DEMOS[slug] ?? ROPEWALK_DEMOS[slug] ?? POTTERYSHOP_DEMOS[slug] ?? MAPSHOP_DEMOS[slug] ?? KITESHOP_DEMOS[slug] ?? PAWPRINT_DEMOS[slug] ?? TOLLHOUSE_DEMOS[slug] ?? WHEELWRIGHT_DEMOS[slug] ?? SMOKEHOUSE_DEMOS[slug] ?? BOOKMENDER_DEMOS[slug] ?? PHARMACYHATCH_DEMOS[slug] ?? LOCKKEEPER_DEMOS[slug] ?? CHIMNEYSWEEP_DEMOS[slug] ?? WEATHERBOARD_DEMOS[slug] ?? TAILORSHOP_DEMOS[slug] ?? COBBLERBENCH_DEMOS[slug] ?? GLASSHOUSE_DEMOS[slug] ?? BOOKPLATE_DEMOS[slug] ?? BASKETRY_DEMOS[slug] ?? COURSE_CREATOR_DEMOS[slug] ?? MAPS_DEMOS_EXTRA3[slug] ?? MUSIC_DEMOS_EXTRA3[slug];
  if (!demo) return null;
  return <div className="rounded-xl border border-border bg-secondary/40 p-6">{demo()}</div>;
}
