import React, { useEffect, useState } from "react";
import {
  URLContainsBuilder,
  URLContainsItem,
} from "../components/form/urlContains";
import { SelectInput } from "../components/form/select";
import {
  type,
  urlContains,
  audience,
  audienceWithOptions,
  Field,
} from "../data/pfa-fields";
import { NumberedSection } from "../components/form/numberedSection";

interface TargetingSectionProps {
  formValues: { [key: string]: string };
  isFieldSet: (id: string) => boolean;
  handleChange: (id: string, value: URLContainsItem[] | string) => void;
  apitoken: string;
}

export const TargetingSection: React.FC<TargetingSectionProps> = ({
  formValues,
  handleChange,
  isFieldSet,
  apitoken,
}) => {
  const [audienceField, setAudienceField] = useState<Field | null>(null);

  useEffect(() => {
    const fetchAudienceField = async () => {
      const field = await audienceWithOptions(apitoken);
      setAudienceField(field);
    };

    fetchAudienceField();
  }, [apitoken]);

  return (
    <>
      <NumberedSection
        number={2}
        headline={
          "Would you like your experience only shown to a specific audience?"
        }
      >
        {audienceField && (
          <SelectInput
            field={audienceField}
            position={"default"}
            visible={isFieldSet(type.id)}
            formValues={formValues}
            handleChange={handleChange}
          />
        )}
      </NumberedSection>

      <NumberedSection
        number={3}
        headline={"Where would you like your experience to be displayed?"}
        sx={{ pt: 0 }}
      >
        <URLContainsBuilder
          field={urlContains}
          visible={isFieldSet(type.id)}
          formValues={formValues}
          handleChange={handleChange}
        />
      </NumberedSection>
    </>
  );
};
