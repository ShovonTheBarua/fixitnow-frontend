"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useActionState, useEffect } from "react";
import { CreateProfile, UpdateProfile } from "../_actions/createProfile";
import { toast } from "sonner";

type TechProfile = {
  id: string;
  image: string;
  skills: string[];
  pricing: string;
  experience: number;
  createdAt: string;
  updatedAt: string;
  userId: string;
};

type TechProfileProps = {
  mode: "edit" | "create";
  profile?: TechProfile;
};

export function CreateTechProfile({ mode, profile }: TechProfileProps) {
  const action =
    mode === "edit" && profile
      ? UpdateProfile.bind(null, profile?.id)
      : CreateProfile;

  const [state, FormAction, pending] = useActionState(action, false);

  useEffect(() => {
    if (!state) return;
    if (state.success) {
      toast.success(
        state.message || mode === "edit"
          ? "Profile updated successfully"
          : "Profile created successfully",
      );
    }
    if (!state.success) {
      toast.error(state.message || "Something went wrong");
    }
  }, [state, mode]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {mode === "edit" ? "Update" : "Create"} Your Profile
        </CardTitle>
        <CardDescription>
          Enter your information to be part of technician community
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={FormAction}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="image">Image</FieldLabel>
              <Input
                id="image"
                name="image"
                type="text"
                defaultValue={profile ? profile.image : ""}
                placeholder="Image url"
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="skills">Skills</FieldLabel>
              <Input
                id="skills"
                type="text"
                name="skills"
                defaultValue={profile ? profile.skills.join(", ") : ""}
                placeholder="Plumbing, Pipe Fitting"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="experience">Experience</FieldLabel>
              <Input
                id="experience"
                type="number"
                name="experience"
                defaultValue={profile ? profile.experience : ""}
                placeholder="3"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="pricing">Pricing </FieldLabel>
              <Input
                id="pricing"
                type="text"
                name="pricing"
                defaultValue={profile ? profile.pricing : ""}
                placeholder="1000"
              />
            </Field>

            <FieldGroup>
              <Field>
                <Button type="submit">
                  {mode === "edit" ? "update profile" : "create profile"}
                </Button>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
