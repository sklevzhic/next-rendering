'use client';

import * as React from 'react';

import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogClose as ShClose,
  DialogFooter as ShFooter,
  DialogHeader as ShHeader,
  DialogTitle as ShTitle,
} from '@/shared/ui/dialog';

type ModalRootProps = {
  title?: React.ReactNode;
  trigger?: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  contentClassName?: string;
  children?: React.ReactNode;
};

type HeaderProps = { children?: React.ReactNode };
const Header = ({ children }: HeaderProps) => {
  return <ShHeader>{children}</ShHeader>;
};

type TitleProps = { children?: React.ReactNode };
const Title = ({ children }: TitleProps) => {
  return <ShTitle>{children}</ShTitle>;
};

type BodyProps = { children?: React.ReactNode; className?: string };
const Body = ({ children, className }: BodyProps) => {
  return <div className={className}>{children}</div>;
};

type FooterProps = { children?: React.ReactNode };
const Footer = ({ children }: FooterProps) => {
  return <ShFooter>{children}</ShFooter>;
};

type CloseProps = { asChild?: boolean; children?: React.ReactNode };
const Close = ({ asChild = true, children }: CloseProps) => {
  return <ShClose asChild={asChild}>{children ?? <button type="button">Close</button>}</ShClose>;
};

interface ModalRootComponent extends React.FC<ModalRootProps> {
  Header: typeof Header;
  Title: typeof Title;
  Body: typeof Body;
  Footer: typeof Footer;
  Close: typeof Close;
}

const ModalRootComponent: ModalRootComponent = ({
  title,
  trigger,
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  contentClassName,
  children,
}) => {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!isControlled) {
          setInternalOpen(next);
        }
        onOpenChange?.(next);
      }}
    >
      {trigger ? <DialogTrigger asChild>{trigger}</DialogTrigger> : null}

      <DialogContent className={contentClassName}>
        {title ? (
          <ShHeader>
            <ShTitle>{title}</ShTitle>
          </ShHeader>
        ) : null}

        {children}
      </DialogContent>
    </Dialog>
  );
};

ModalRootComponent.Header = Header;
ModalRootComponent.Title = Title;
ModalRootComponent.Body = Body;
ModalRootComponent.Footer = Footer;
ModalRootComponent.Close = Close;

export const ModalRoot = ModalRootComponent as ModalRootComponent & {
  Header: typeof Header;
  Title: typeof Title;
  Body: typeof Body;
  Footer: typeof Footer;
  Close: typeof Close;
};
