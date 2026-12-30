import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { uniqueSlug } from "@/lib/stock/rules";
import type { addItem } from "@/lib/api/demo-catalog";
import { addItemSchema, type AddItemFields, type AddItemValues } from "./addItemSchema";
import { controlStyles, Field } from "./Field";
import { PhotoChoice } from "./PhotoChoice";
import type { PhotoOption } from "./photos";

interface AddItemDialogProps {
  photos: PhotoOption[];
  takenSlugs: string[];
  onClose: () => void;
  onAdd: typeof addItem;
}

export function AddItemDialog({ photos, takenSlugs, onClose, onAdd }: AddItemDialogProps) {
  const { register, handleSubmit, control, setValue, formState } = useForm<
    AddItemFields,
    unknown,
    AddItemValues
  >({
    resolver: zodResolver(addItemSchema),
    mode: "onTouched", // eroarea apare când ieși din câmp, nu abia la final
    defaultValues: {
      name: "",
      kind: "floare",
      priceInBani: "",
      size: "mediu",
      stock: "",
      image: "",
    },
  });
  const kind = useWatch({ control, name: "kind" });
  const { errors } = formState;

  /** Leagă câmpul de formular și de mesajul lui de eroare. */
  const text = (name: "name" | "priceInBani" | "stock") => ({
    ...register(name),
    id: name,
    autoComplete: "off",
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": `${name}-eroare`,
    className: controlStyles,
  });

  function save({ image, ...values }: AddItemValues) {
    const slug = uniqueSlug(values.name, takenSlugs);
    onAdd({
      ...values,
      id: `demo-${slug}`,
      slug,
      images: [image],
      // Tăietura ține de poză, deci vine odată cu ea.
      vaseImages: photos.find((photo) => photo.src === image)?.vaseImages,
      isActive: true,
      isSample: true,
    });
  }

  return (
    <Dialog title="Adaugă floare" onClose={onClose}>
      <form noValidate onSubmit={handleSubmit(save)} className="grid gap-4">
        <Field id="name" label="Nume" error={errors.name?.message}>
          <input {...text("name")} />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field id="kind" label="Tip">
            <select
              id="kind"
              className={controlStyles}
              // Pozele se schimbă odată cu tipul, deci alegerea veche nu mai e valabilă.
              {...register("kind", { onChange: () => setValue("image", "") })}
            >
              <option value="floare">Floare</option>
              <option value="verdeata">Verdeață</option>
            </select>
          </Field>
          <Field id="size" label="Mărime">
            <select id="size" className={controlStyles} {...register("size")}>
              <option value="mic">Mică</option>
              <option value="mediu">Medie</option>
              <option value="mare">Mare</option>
            </select>
          </Field>
          <Field id="priceInBani" label="Preț pe fir (lei)" error={errors.priceInBani?.message}>
            <input inputMode="decimal" {...text("priceInBani")} />
          </Field>
          <Field id="stock" label="Stoc (fire)" error={errors.stock?.message}>
            <input inputMode="numeric" {...text("stock")} />
          </Field>
        </div>
        <PhotoChoice
          photos={photos.filter((photo) => photo.kind === kind)}
          error={errors.image?.message}
          registration={register("image")}
        />
        <p className="text-content-muted text-sm">
          Încărcarea pozelor noi vine odată cu backend-ul.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button type="submit">Salvează</Button>
          <Button tone="soft" onClick={onClose}>
            Renunță
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
