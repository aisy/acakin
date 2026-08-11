import { createFileRoute } from '@tanstack/react-router'
import FormData from '~/components/forms/FormData'
import { Button } from '~/components/ui/button'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="flex gap-4">
      <div className='w-2/5 bg-gray-200 p-4 rounded-xl'>
        <FormData onSubmitSuccess={() => { }}/>
      </div>
      <div className='w-3/5 bg-gray-200 p-4 rounded-xl'>
          <Button
            size={"lg"}
            type='button'
            variant={"default"}
          >
            Hello
        </Button>
        </div>
      </div>
  )
}
