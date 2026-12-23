import { renderToStaticMarkup } from "react-dom/server";
import NextLink from "next/link";
import { describe, expect, it, vi } from "vitest";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./breadcrumb";
import { Alert, AlertDescription, AlertTitle } from "./alert";
import { Badge } from "./badge";
import { Button } from "./button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "./dialog";
import {
  Checkbox,
  Field,
  FieldError,
  FieldLabel,
  Input,
  Select,
  Switch,
} from "./form";
import { Link } from "./link";
import { LoadingIndicator, Skeleton } from "./loading";
import {
  Navigation,
  NavigationItem,
  NavigationLink,
  NavigationList,
} from "./navigation";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "./pagination";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";
import {
  BlockedState,
  EmptyState,
  ErrorState,
  LoadingState,
  PermissionDeniedState,
} from "./ui-state";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./tabs";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) =>
    ({
      "pagination.label": "Pagination",
      "pagination.previous": "Previous page",
      "pagination.next": "Next page",
      "breadcrumb.label": "Breadcrumb",
    })[key] ?? key,
}));

describe("shared accessible UI primitives", () => {
  it("renders button loading and disabled contracts", () => {
    const markup = renderToStaticMarkup(
      <Button isLoading loadingLabel="Saving">
        Save
      </Button>,
    );

    expect(markup).toContain('disabled=""');
    expect(markup).toContain('aria-busy="true"');
    expect(markup).toContain("Saving");
    expect(markup).not.toContain(">Save<");
    expect(markup).toContain("motion-reduce:animate-none");

    const disabledMarkup = renderToStaticMarkup(
      <Button disabled>Disabled</Button>,
    );
    expect(disabledMarkup).toContain('disabled=""');
  });

  it("passes button children through asChild composition", () => {
    const markup = renderToStaticMarkup(
      <Button asChild isLoading loadingLabel="Saving">
        <NextLink href="/am">Save</NextLink>
      </Button>,
    );

    expect(markup).toContain('href="/am"');
    expect(markup).toContain('aria-disabled="true"');
    expect(markup).toContain('aria-busy="true"');
    expect(markup).toContain('tabindex="-1"');
    expect(markup).toContain("Saving");
    expect(markup).not.toContain(">Save<");

    const disabledMarkup = renderToStaticMarkup(
      <Button asChild disabled>
        <button type="button">Disabled</button>
      </Button>,
    );
    expect(disabledMarkup).toContain('disabled=""');
  });

  it("renders semantic link and form contracts", () => {
    const markup = renderToStaticMarkup(
      <Field>
        <FieldLabel htmlFor="name">Name</FieldLabel>
        <Input id="name" aria-invalid="true" />
        <FieldError id="name-error">Required</FieldError>
        <Select aria-label="Language">
          <option value="am">Amharic</option>
        </Select>
        <Checkbox aria-label="Accept" />
        <Switch aria-label="Enabled" />
      </Field>,
    );

    expect(markup).toContain('for="name"');
    expect(markup).toContain('aria-invalid="true"');
    expect(markup).toContain('role="alert"');
    expect(markup).toContain('role="checkbox"');
    expect(markup).toContain('role="switch"');

    const linkMarkup = renderToStaticMarkup(
      <Link asChild>
        <NextLink href="/am">Home</NextLink>
      </Link>,
    );
    expect(linkMarkup).toContain('href="/am"');
  });

  it("renders card, badge and alert semantics", () => {
    const markup = renderToStaticMarkup(
      <Card>
        <CardHeader>
          <CardTitle>Title</CardTitle>
          <CardDescription>Description</CardDescription>
        </CardHeader>
        <CardContent>Content</CardContent>
      </Card>,
    );
    const badgeMarkup = renderToStaticMarkup(
      <Badge variant="warning">Blocked</Badge>,
    );
    const alertMarkup = renderToStaticMarkup(
      <Alert variant="destructive">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>Try again</AlertDescription>
      </Alert>,
    );

    expect(markup).toContain("<article");
    expect(markup).toContain("<h2");
    expect(badgeMarkup).toContain("Blocked");
    expect(alertMarkup).toContain('role="alert"');
  });

  it("renders dialog trigger contract", () => {
    const markup = renderToStaticMarkup(
      <Dialog open>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent>
          <DialogTitle>Dialog title</DialogTitle>
          <DialogDescription>Dialog description</DialogDescription>
        </DialogContent>
      </Dialog>,
    );

    expect(markup).toContain("Open");
    expect(markup).toContain('aria-haspopup="dialog"');
    expect(markup).toContain('aria-expanded="true"');
  });

  it("renders semantic navigation, pagination and table markup", () => {
    const navigationMarkup = renderToStaticMarkup(
      <Navigation aria-label="Primary">
        <NavigationList>
          <NavigationItem>
            <NavigationLink asChild>
              <NextLink href="/am">Home</NextLink>
            </NavigationLink>
          </NavigationItem>
        </NavigationList>
      </Navigation>,
    );
    const paginationMarkup = renderToStaticMarkup(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationLink href="/am" isActive>
              1
            </PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>,
    );
    const tableMarkup = renderToStaticMarkup(
      <Table>
        <TableCaption>Table caption</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Value</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );

    expect(navigationMarkup).toContain('aria-label="Primary"');
    expect(paginationMarkup).toContain('aria-current="page"');
    expect(paginationMarkup).toContain('aria-label="Pagination"');
    expect(tableMarkup).toContain("<table");
    expect(tableMarkup).toContain('scope="col"');

    const breadcrumbMarkup = renderToStaticMarkup(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <NextLink href="/am">Home</NextLink>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbPage>Current</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    );
    expect(breadcrumbMarkup).toContain('aria-label="Breadcrumb"');
    expect(breadcrumbMarkup).toContain('aria-current="page"');
  });

  it("renders Radix keyboard and focus contracts", () => {
    const markup = renderToStaticMarkup(
      <Tabs defaultValue="one">
        <TabsList>
          <TabsTrigger value="one">One</TabsTrigger>
          <TabsTrigger value="two">Two</TabsTrigger>
        </TabsList>
        <TabsContent value="one">First</TabsContent>
        <TabsContent value="two">Second</TabsContent>
      </Tabs>,
    );

    expect(markup).toContain('aria-selected="true"');
    expect(markup).toContain('tabindex="0"');
    expect(markup).toContain('tabindex="-1"');
    expect(markup).toContain("focus-visible:ring-3");
  });

  it("renders loading and skeleton contracts", () => {
    const markup = renderToStaticMarkup(
      <>
        <LoadingIndicator label="Loading content" />
        <Skeleton className="h-4 w-full" />
      </>,
    );

    expect(markup).toContain('role="status"');
    expect(markup).toContain("Loading content");
    expect(markup).toContain('aria-hidden="true"');
    expect(markup).toContain("motion-reduce:animate-none");
  });

  it("renders localized UI state semantics", () => {
    const markup = renderToStaticMarkup(
      <>
        <LoadingState />
        <EmptyState />
        <ErrorState />
        <PermissionDeniedState />
        <BlockedState />
      </>,
    );

    expect(markup).toContain('role="status"');
    expect(markup).toContain('role="alert"');
    expect(markup).toContain('aria-busy="true"');
    expect(markup).toContain('data-state="blocked"');
  });
});
