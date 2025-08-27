import { Card } from "@/components/ui/card";

export function HomepageSearchbar() {
    return (
        <Card>
            <div className="inline-flex items-center justify-between">
                <p>Choose itinerary</p>
                <p>Choose dates</p>
                <p>Number of guests</p>
            </div>
        </Card>
    )
}