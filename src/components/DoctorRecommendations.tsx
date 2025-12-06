import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Navigation, Star, Clock, MapPin, Stethoscope, Share2 } from "lucide-react";
import { Doctor, ReportData } from "@/types";
import { toast } from "sonner";

interface DoctorRecommendationsProps {
  report: ReportData;
  doctors: Doctor[];
}

export function DoctorRecommendations({ report, doctors }: DoctorRecommendationsProps) {
  const { currentLanguage, t } = useLanguage();

  const isLocal = currentLanguage.code !== "en";
  const specialist = isLocal
    ? report.recommendedSpecialistLocal
    : report.recommendedSpecialist;

  const handleCall = (phone: string) => {
    window.open(`tel:${phone}`);
  };

  const handleDirections = (doctor: Doctor) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${doctor.lat},${doctor.lng}`;
    window.open(url, "_blank");
  };

  const handleShare = (doctor: Doctor) => {
    const text = `${doctor.name} - ${doctor.specialty}\n${doctor.address}\n${doctor.phone}`;
    if (navigator.share) {
      navigator.share({ title: "Doctor Contact", text });
    } else {
      navigator.clipboard.writeText(text);
      toast.success("Contact copied to clipboard");
    }
  };

  return (
    <div className="space-y-4 animate-fade-up stagger-7">
      {/* Recommended specialist */}
      <Card variant="highlight">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-primary" />
            {t("whichDoctor")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
              <span className="text-2xl">👨‍⚕️</span>
            </div>
            <div>
              <h3 className="font-semibold text-foreground text-lg">{specialist}</h3>
              <p className="text-sm text-muted-foreground">
                Expert for lung infections and breathing issues
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Nearby doctors */}
      <Card variant="default">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            {t("nearbyDoctors")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Simple map placeholder */}
          <div className="relative h-40 rounded-xl bg-secondary/50 overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <MapPin className="w-8 h-8 mx-auto mb-2 text-primary" />
                <p className="text-sm">Map showing {doctors.length} nearby doctors</p>
                <p className="text-xs">Locations from Google Maps</p>
              </div>
            </div>
          </div>

          {/* Doctor list */}
          <div className="space-y-3">
            {doctors.map((doctor) => (
              <div
                key={doctor.id}
                className="p-4 rounded-xl border border-border/50 bg-card hover:border-primary/30 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-semibold text-foreground">
                        {doctor.name}
                      </h4>
                      <span className="flex items-center gap-1 text-xs text-amber-600">
                        <Star className="w-3 h-3 fill-current" />
                        {doctor.rating}
                      </span>
                    </div>
                    <p className="text-sm text-primary mt-0.5">{doctor.specialty}</p>
                    <p className="text-xs text-muted-foreground mt-1 truncate">
                      {doctor.address}
                    </p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {doctor.distance}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {doctor.openHours}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-2 mt-3 pt-3 border-t border-border/50">
                  <Button
                    variant="default"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleCall(doctor.phone)}
                  >
                    <Phone className="w-4 h-4" />
                    {t("call")}
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleDirections(doctor)}
                  >
                    <Navigation className="w-4 h-4" />
                    {t("directions")}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => handleShare(doctor)}
                    aria-label="Share contact"
                  >
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
