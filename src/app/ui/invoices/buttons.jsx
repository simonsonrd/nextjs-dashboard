import { PencilIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import LoadingLink from '@/app/ui/loading-link';

export function CreateInvoice() {
  return (
    <LoadingLink
      href="/ui/invoices/create"
      className="flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      spinnerClassName="h-4 w-4 text-white"
    >
      <span className="hidden md:block">Create Invoice</span>{' '}
      <PlusIcon className="h-5 md:ml-4" />
    </LoadingLink>
  );
}

export function UpdateInvoice({ id }) {
  return (
    <LoadingLink
      href="/ui/invoices"
      className="flex items-center gap-2 rounded-md border p-2 hover:bg-gray-100"
      spinnerClassName="h-4 w-4 text-gray-500"
    >
      <PencilIcon className="w-5" />
    </LoadingLink>
  );
}

export function DeleteInvoice({ id }) {
  return (
    <>
      <button className="rounded-md border p-2 hover:bg-gray-100">
        <span className="sr-only">Delete</span>
        <TrashIcon className="w-5" />
      </button>
    </>
  );
}
