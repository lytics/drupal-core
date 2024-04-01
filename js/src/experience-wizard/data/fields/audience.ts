import { Field, SelectOption } from "../pfa-fields";

const getAvailableAudiences = (apitoken: string): Promise<SelectOption[]> => {
  console.log("Fetching available audiences", apitoken);
  return fetch(
    "https://api.lytics.io/v2/segment?table=user&valid=true&kind=segment",
    {
      method: "GET",
      headers: {
        Authorization: apitoken,
      },
    }
  )
    .then((response) => {
      if (!response.ok) {
        console.error("Request failed with status:", response.status);
        return [];
      }
      return response.json();
    })
    .then((data) => {
      console.log(data);
      const segs = data.data;
      if (!Array.isArray(segs)) {
        console.error("Unexpected response format");
        return [];
      }
      const publicSegments = segs.filter(
        (segment: any) => segment.is_public === true
      );
      const options: SelectOption[] = publicSegments.map((segment: any) => ({
        label: segment.name,
        value: segment.name,
        type: "string",
      }));

      // sort by label
      options.sort((a, b) => a.label.localeCompare(b.label));

      return options;
    })
    .catch((error) => {
      console.error("Error fetching available audiences:", error);
      return [];
    });
};

export const Audience: Field = {
  id: "audience",
  label: "Target Audience",
  description: "Restrict the audience that can see this experience.",
  type: "string",
  method: "select",
  required: false,
  hidden: true,
  dependencies: [],
  render: "details.audience",
};

export const AudienceWithOptions: (apitoken: string) => Promise<Field> = async (
  apitoken: string
) => {
  let payload = Audience;
  payload.options = await getAvailableAudiences(apitoken);
  return payload;
};
