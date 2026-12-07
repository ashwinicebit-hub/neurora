"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { coursesData } from "@/data/courses";
import { submitEnquiry } from "@/lib/services/enquiry.service";
import { enquirySchema, EnquirySchemaInput } from "@/lib/validations/enquiry";
import { EnquiryResponse } from "@/types";
import { Button } from "@/components/ui/Button";
import { AlertCircle, CheckCircle2, Loader2, ArrowRight } from "lucide-react";

interface EnquiryFormProps {
  defaultCourse?: string;
  compact?: boolean;
}

export function EnquiryForm({
  defaultCourse = "",
  compact = false,
}: EnquiryFormProps) {
  const [submissionResult, setSubmissionResult] =
    useState<EnquiryResponse | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquirySchemaInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      mobileNumber: "",
      email: "",
      courseInterestedIn: defaultCourse || "",
      qualification: "",
      learningMode: "Online",
      message: "",
      website: "",
    },
  });

  useEffect(() => {
    if (defaultCourse) {
      setValue("courseInterestedIn", defaultCourse);
    }
  }, [defaultCourse, setValue]);

  const onSubmit = async (data: EnquirySchemaInput) => {
    setSubmitError(null);
    setSubmissionResult(null);

    try {
      const response = await submitEnquiry(data);
      if (response.success) {
        setSubmissionResult(response);
        reset({
          fullName: "",
          mobileNumber: "",
          email: "",
          courseInterestedIn: defaultCourse || "",
          qualification: "",
          learningMode: "Online",
          message: "",
          website: "",
        });
      } else {
        setSubmitError(response.message);
      }
    } catch {
      setSubmitError(
        "Something went wrong while processing your request. Please try again."
      );
    }
  };

  if (submissionResult?.success) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-[#F26A38]"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F26A38]">
              Demo Reference: {submissionResult.referenceId}
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#191919]">
              Counselling Request Recorded (Demo Mode)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#77736C]">
              {submissionResult.message}
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-5"
              onClick={() => setSubmissionResult(null)}
            >
              Submit Another Enquiry
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] p-6 shadow-xs sm:p-8"
    >
      {/* Honeypot Spam Field (visually hidden, inaccessible to normal users) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {submitError ? (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-sm border border-[#F26A38]/40 bg-[#F26A38]/10 p-3.5 text-sm text-[#191919]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F26A38]" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div className={compact ? "sm:col-span-2" : ""}>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-[#191919]"
          >
            Full Name <span className="text-[#F26A38]">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="e.g., Ananya Sharma"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            {...register("fullName")}
            className="mt-1.5 w-full rounded-sm border border-[#E2DDD3] bg-[#F8F6F1]/50 px-3.5 py-2.5 text-sm text-[#191919] placeholder:text-[#77736C]/70 focus:border-[#F26A38] focus:bg-white focus:outline-none"
          />
          {errors.fullName ? (
            <p id="fullName-error" className="mt-1 text-xs text-[#F26A38]">
              {errors.fullName.message}
            </p>
          ) : null}
        </div>

        {/* Mobile Number */}
        <div>
          <label
            htmlFor="mobileNumber"
            className="block text-xs font-semibold uppercase tracking-wider text-[#191919]"
          >
            Mobile Number (India) <span className="text-[#F26A38]">*</span>
          </label>
          <input
            id="mobileNumber"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            aria-invalid={Boolean(errors.mobileNumber)}
            aria-describedby={errors.mobileNumber ? "mobile-error" : undefined}
            {...register("mobileNumber")}
            className="mt-1.5 w-full rounded-sm border border-[#E2DDD3] bg-[#F8F6F1]/50 px-3.5 py-2.5 text-sm text-[#191919] placeholder:text-[#77736C]/70 focus:border-[#F26A38] focus:bg-white focus:outline-none"
          />
          {errors.mobileNumber ? (
            <p id="mobile-error" className="mt-1 text-xs text-[#F26A38]">
              {errors.mobileNumber.message}
            </p>
          ) : null}
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#191919]"
          >
            Email Address <span className="text-[#F26A38]">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
            className="mt-1.5 w-full rounded-sm border border-[#E2DDD3] bg-[#F8F6F1]/50 px-3.5 py-2.5 text-sm text-[#191919] placeholder:text-[#77736C]/70 focus:border-[#F26A38] focus:bg-white focus:outline-none"
          />
          {errors.email ? (
            <p id="email-error" className="mt-1 text-xs text-[#F26A38]">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        {/* Course Interested In */}
        <div>
          <label
            htmlFor="courseInterestedIn"
            className="block text-xs font-semibold uppercase tracking-wider text-[#191919]"
          >
            Course Interested In <span className="text-[#F26A38]">*</span>
          </label>
          <select
            id="courseInterestedIn"
            aria-invalid={Boolean(errors.courseInterestedIn)}
            aria-describedby={
              errors.courseInterestedIn ? "course-error" : undefined
            }
            {...register("courseInterestedIn")}
            className="mt-1.5 w-full rounded-sm border border-[#E2DDD3] bg-[#F8F6F1]/50 px-3.5 py-2.5 text-sm text-[#191919] focus:border-[#F26A38] focus:bg-white focus:outline-none"
          >
            <option value="">Select a program...</option>
            <option value="Not Sure — Need Career Counselling">
              Not Sure — Need Career Counselling
            </option>
            {coursesData.map((course) => (
              <option key={course.slug} value={course.title}>
                {course.title} ({course.duration})
              </option>
            ))}
          </select>
          {errors.courseInterestedIn ? (
            <p id="course-error" className="mt-1 text-xs text-[#F26A38]">
              {errors.courseInterestedIn.message}
            </p>
          ) : null}
        </div>

        {/* Qualification */}
        <div>
          <label
            htmlFor="qualification"
            className="block text-xs font-semibold uppercase tracking-wider text-[#191919]"
          >
            Current Education / Qualification{" "}
            <span className="text-[#F26A38]">*</span>
          </label>
          <input
            id="qualification"
            type="text"
            placeholder="e.g., B.Tech Student, B.Com Graduate, Working Professional"
            aria-invalid={Boolean(errors.qualification)}
            aria-describedby={
              errors.qualification ? "qualification-error" : undefined
            }
            {...register("qualification")}
            className="mt-1.5 w-full rounded-sm border border-[#E2DDD3] bg-[#F8F6F1]/50 px-3.5 py-2.5 text-sm text-[#191919] placeholder:text-[#77736C]/70 focus:border-[#F26A38] focus:bg-white focus:outline-none"
          />
          {errors.qualification ? (
            <p id="qualification-error" className="mt-1 text-xs text-[#F26A38]">
              {errors.qualification.message}
            </p>
          ) : null}
        </div>

        {/* Preferred Learning Mode */}
        <div className="sm:col-span-2">
          <span className="block text-xs font-semibold uppercase tracking-wider text-[#191919]">
            Preferred Learning Mode <span className="text-[#F26A38]">*</span>
          </span>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {(["Online", "Offline"] as const).map((mode) => (
              <label
                key={mode}
                className="flex cursor-pointer items-center gap-2.5 rounded-sm border border-[#E2DDD3] bg-[#F8F6F1]/50 px-4 py-2.5 text-sm font-medium text-[#191919] transition-colors hover:border-[#F26A38] has-[:checked]:border-[#F26A38] has-[:checked]:bg-[#F26A38]/8"
              >
                <input
                  type="radio"
                  value={mode}
                  {...register("learningMode")}
                  className="h-4 w-4 accent-[#F26A38]"
                />
                <span>{mode === "Online" ? "Online (Live Cohort)" : "Offline (Classroom)"}</span>
              </label>
            ))}
          </div>
          {errors.learningMode ? (
            <p className="mt-1 text-xs text-[#F26A38]">
              {errors.learningMode.message}
            </p>
          ) : null}
        </div>

        {/* Message (Optional) */}
        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="block text-xs font-semibold uppercase tracking-wider text-[#191919]"
          >
            Message <span className="font-normal text-[#77736C]">(Optional)</span>
          </label>
          <textarea
            id="message"
            rows={3}
            placeholder="Share your learning goals, background, or questions for our counsellor..."
            aria-invalid={Boolean(errors.message)}
            {...register("message")}
            className="mt-1.5 w-full rounded-sm border border-[#E2DDD3] bg-[#F8F6F1]/50 px-3.5 py-2.5 text-sm text-[#191919] placeholder:text-[#77736C]/70 focus:border-[#F26A38] focus:bg-white focus:outline-none"
          />
          {errors.message ? (
            <p className="mt-1 text-xs text-[#F26A38]">
              {errors.message.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting Request...</span>
            </>
          ) : (
            <>
              <span>Get Free Career Counselling</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
        <p className="text-[11px] text-[#77736C]">
          Demo form — no personal data is stored or transmitted.
        </p>
      </div>
    </form>
  );
}
