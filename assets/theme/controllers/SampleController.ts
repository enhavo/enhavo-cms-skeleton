import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
    public connect() {
        console.log("Connected");
    }
}
