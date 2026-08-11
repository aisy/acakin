import React, { FC, useEffect } from "react";
import { useForm } from "@tanstack/react-form";
import { formDataValues } from "~/types/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Textarea } from "~/components/ui/textarea";
import { Label } from "~/components/ui/label";
import { Button } from "~/components/ui/button";
import { convertStringArray } from "~/lib/utils";
import storeListLottery  from "~/stores/storeListLottery";

interface formDataProps {
  onSubmitSuccess: (data: formDataValues) => void;
}

const FormData: FC<formDataProps> = ({ onSubmitSuccess }) => {
  const { setListLottery, listLottery, shuffleDuration, setMinValue, setMaxValue, setLotteryMode } = storeListLottery();
  const [activeTab, setActiveTab] = React.useState("list");

  const form = useForm({
    defaultValues: {
      listData: "",
      durationShuffle: [shuffleDuration],
    } as formDataValues,
    onSubmit: async ({ value }) => {
      const convertedListData = convertStringArray(value.listData);
      console.log(convertedListData);
      console.log(listLottery);
      // onSubmitSuccess({ ...value });
    },
  });

  // handle listLottery changes
  useEffect(() => {
    if (listLottery.length > 0) {
      form.setFieldValue("listData", listLottery.join(", "));
    }
  }, [listLottery, form]);

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation()
          form.handleSubmit();
        }}
      >
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className={"w-full gap-4"}
        >
          <TabsList className={"bg-gray-200"}>
            <TabsTrigger value="list" className={"data-active:bg-primary! data-active:text-primary-foreground! dark:data-active:border-transparent!"}>Input Daftar</TabsTrigger>
            <TabsTrigger value="number" className={"data-active:bg-primary! data-active:text-primary-foreground! dark:data-active:border-transparent!"}>Input Angka</TabsTrigger>
          </TabsList>
          <TabsContent value={"list"}>
            <form.Field
              name="listData"
              validators={{
                onChange: ({ value }) => (!value ? "Mohon isi list!" : undefined),
              }}
            >
              {
                (field) => (
                  <div className={"flex flex-col gap-2"}>
                  <Label htmlFor={field.name} />
                  <Textarea
                    name={field.name}
                    placeholder="Masukkan List"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                      className={
                      field.state.meta.isTouched && field.state.meta.errors.length
                        ? "border-destructive focus-visible:ring-destructive"
                        : "border-gray-500"
                    }
                  />
                  </div>
                )
              }
            </form.Field>
            {shuffleDuration }
            <form.Subscribe
              selector={(state) => [state.canSubmit, state.isSubmitting]}
            >
              {([canSubmit, isSubmitting]) => (
                <Button type="submit" disabled={!canSubmit}>
                  { isSubmitting ? "Memproses..." : "Simpan Data"}
                </Button>
              )}
            </form.Subscribe>
          </TabsContent>
          <TabsContent value={"number"}>
            1234
          </TabsContent>
        </Tabs>
      </form>
    </div>
  );
};

export default FormData;
