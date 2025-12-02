import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Activity, ReactNode } from "react";

export function DialogButton({
  variant,
  title,
  description,
  buttonTitle,
  children,
}: Readonly<{
  buttonTitle: string | ReactNode;
  title?: string;
  variant?:
    | "link"
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost";
  description?: string;
  children: ReactNode;
}>) {
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button variant={variant ?? "outline"}>{buttonTitle}</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <Activity mode={title ? "visible" : "hidden"}>
              <DialogTitle>{title}</DialogTitle>
            </Activity>
            <Activity mode={description ? "visible" : "hidden"}>
              <DialogDescription>{description}</DialogDescription>
            </Activity>
          </DialogHeader>
          <div className="grid gap-4">{children}</div>
        </DialogContent>
      </form>
    </Dialog>
  );
}
